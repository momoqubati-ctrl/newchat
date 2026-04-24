class EnsureIndexes {
    constructor(dao) {
        this.dao = dao;
        this._runPromise = null;
    }

    indexSpecs() {
        return [
            { table: "users", name: "idx_users_uid", columns: "uid" },
            { table: "users", name: "idx_users_lid", columns: "lid" },
            { table: "users", name: "idx_users_token", columns: "token" },
            { table: "users", name: "idx_users_ip", columns: "ip" },
            { table: "users", name: "idx_users_fp", columns: "fp" },
            { table: "users", name: "idx_users_topic", columns: "topic" },

            { table: "rooms", name: "idx_rooms_id", columns: "id" },
            { table: "rooms", name: "idx_rooms_owner", columns: "owner" },
            { table: "rooms", name: "idx_rooms_topic", columns: "topic" },

            { table: "site", name: "idx_site_ids", columns: "ids" },
            { table: "site", name: "idx_site_host", columns: "host" },

            { table: "hosts", name: "idx_hosts_hostname", columns: "hostname" },
            { table: "hosts", name: "idx_hosts_setting", columns: "setting" },

            { table: "band", name: "idx_band_device_band", columns: "device_band" },
            { table: "band", name: "idx_band_ip_band", columns: "ip_band" },
            { table: "band", name: "idx_band_country_band", columns: "country_band" },
            { table: "band", name: "idx_band_decoderDans", columns: "decoderDans" },
            { table: "band", name: "idx_band_name_band", columns: "name_band" },

            { table: "bars", name: "idx_bars_bid", columns: "bid" },
            { table: "bars", name: "idx_bars_uid", columns: "uid" },
            { table: "bars", name: "idx_bars_lid", columns: "lid" },
            { table: "bars", name: "idx_bars_lid_bid", columns: "lid, bid" },

            { table: "bots", name: "idx_bots_id", columns: "id" },
            { table: "bots", name: "idx_bots_room", columns: "room" },
            { table: "bots", name: "idx_bots_stat", columns: "stat" },

            { table: "cuts", name: "idx_cuts_text1", columns: "text1" },
            { table: "histletter", name: "idx_histletter_ip", columns: "ip" },
            { table: "histletter", name: "idx_histletter_topic", columns: "topic" },
            { table: "intromsg", name: "idx_intromsg_category", columns: "category" },

            { table: "logs", name: "idx_logs_ip", columns: "ip" },
            { table: "logs", name: "idx_logs_time", columns: "time(32)" },
            { table: "logs", name: "idx_logs_state", columns: "state" },
            { table: "logs", name: "idx_logs_lookup", columns: "ip(191), state(100), topic(100), username(100)" },

            { table: "names", name: "idx_names_ip", columns: "ip" },
            { table: "names", name: "idx_names_fp", columns: "fp" },
            { table: "names", name: "idx_names_iduser", columns: "iduser" },
            { table: "names", name: "idx_names_lookup", columns: "ip(191), fp(191), topic(100), username(100)" },

            { table: "notext", name: "idx_notext_type", columns: "type" },
            { table: "notext", name: "idx_notext_path", columns: "path" },
            { table: "owner", name: "idx_owner_room", columns: "room" },

            { table: "stats", name: "idx_stats_ip", columns: "ip" },
            { table: "stats", name: "idx_stats_room", columns: "room" },
            { table: "stats", name: "idx_stats_time", columns: "time" },

            { table: "storie", name: "idx_storie_sid", columns: "sid" },
            { table: "StorieView", name: "idx_storieview_lookup", columns: "idsto, item, sid" },
            { table: "StorieView", name: "idx_storieview_sid", columns: "sid" },
            { table: "StorieView", name: "idx_storieview_idsto", columns: "idsto" },

            { table: "sub", name: "idx_sub_iduser", columns: "iduser" },
            { table: "sub", name: "idx_sub_sub", columns: "sub" },
            { table: "sub", name: "idx_sub_timefinish", columns: "timefinish" },

            { table: "Top10wall", name: "idx_top10wall_uid", columns: "uid" },
            { table: "Top10wall", name: "idx_top10wall_uid_otype", columns: "uid, otype" },

            { table: "coin_ledger", name: "idx_txid", columns: "txid" },
            { table: "coin_ledger", name: "idx_user_uid", columns: "user_uid" },
            { table: "coin_ledger", name: "idx_created_at", columns: "created_at" },

            { table: "gift_notifications", name: "idx_to_uid_read", columns: "to_uid, is_read" },
            { table: "gift_notifications", name: "idx_gift_created_at", columns: "created_at" },
            { table: "gift_notifications", name: "idx_gift_txid", columns: "txid" },

            { table: "room_welcome_visits", name: "idx_room_welcome_room", columns: "room_id" },
            { table: "room_welcome_visits", name: "idx_room_welcome_identity", columns: "identity_key" },
            { table: "profile_visits", name: "idx_profile_visits_owner", columns: "owner_id" },
            { table: "profile_visits", name: "idx_profile_visits_visitor", columns: "visitor_id" },
            { table: "followers", name: "idx_followers_follower", columns: "follower_id" },
            { table: "followers", name: "idx_followers_following", columns: "following_id" },
            { table: "followers", name: "idx_followers_pair", columns: "follower_id, following_id", unique: true }
        ];
    }

    ensureIndex(spec) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND INDEX_NAME = ?";
        return this.dao.get(checkSql, [spec.table, spec.name]).then((row) => {
            if (row && Number(row.c) > 0) {
                return true;
            }
            const uniqueSql = spec.unique ? "UNIQUE " : "";
            return this.dao.run("ALTER TABLE " + spec.table + " ADD " + uniqueSql + "INDEX " + spec.name + " (" + spec.columns + ")").catch((err) => {
                if (err && (
                    err.code === "ER_DUP_KEYNAME" ||
                    Number(err.errno) === 1061 ||
                    err.code === "ER_CANT_CREATE_TABLE" ||
                    err.code === "ER_NO_SUCH_TABLE" ||
                    Number(err.errno) === 1146 ||
                    err.code === "ER_DUP_FIELDNAME"
                )) {
                    return true;
                }
                throw err;
            });
        });
    }

    run() {
        if (this._runPromise) {
            return this._runPromise;
        }
        const specs = this.indexSpecs();
        this._runPromise = specs.reduce((p, spec) => {
            return p.then(() => this.ensureIndex(spec));
        }, Promise.resolve()).catch((err) => {
            this._runPromise = null;
            console.log("[DB:INDEX] Failed to ensure indexes", err && err.message ? err.message : err);
            throw err;
        });
        return this._runPromise;
    }
}

module.exports = EnsureIndexes;
