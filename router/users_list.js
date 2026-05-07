const CacheService = require("../database/cache");

class GetUsers {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }

    ensureColumnExists(columnName, columnDefinition) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = ?";
        return this.dao.get(checkSql, [columnName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            return this.dao.run("ALTER TABLE users ADD COLUMN " + columnName + " " + columnDefinition).catch((err) => {
                if (err && (err.code === "ER_DUP_FIELDNAME" || Number(err.errno) === 1060)) {
                    return true;
                }
                throw err;
            });
        });
    }
    ensureIndexExists(indexName, columnName, unique) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND INDEX_NAME = ?";
        return this.dao.get(checkSql, [indexName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            const uniqueSql = unique ? "UNIQUE " : "";
            return this.dao.run("ALTER TABLE users ADD " + uniqueSql + "INDEX " + indexName + " (" + columnName + ")").catch((err) => {
                if (err && (err.code === "ER_DUP_KEYNAME" || Number(err.errno) === 1061)) {
                    return true;
                }
                throw err;
            });
        });
    }

    createTable() {
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        const sql = `
    CREATE TABLE IF NOT EXISTS users (
      idreg INTEGER PRIMARY KEY AUTO_INCREMENT,
      bg VARCHAR(255) DEFAULT "#FFFFFF",
      gcol VARCHAR(255) DEFAULT "#FFFFFF",
      mcol VARCHAR(255) DEFAULT "#000000",
      ucol VARCHAR(255) DEFAULT "#000000",
      evaluation INT DEFAULT 0,
      ico VARCHAR(255) DEFAULT "",
      ip VARCHAR(255) DEFAULT "",
      fp VARCHAR(255) DEFAULT "",
      id VARCHAR(255),
      lid VARCHAR(255),
	  uid VARCHAR(255),
      msg VARCHAR(255) DEFAULT "(عضو جديد)",
      pic VARCHAR(255) DEFAULT "pic.png",
      pich VARCHAR(255) DEFAULT "pich.png",
      power VARCHAR(255) DEFAULT "",
      rep BIGINT DEFAULT 0,
      wall_post_likes BIGINT DEFAULT 0,
      gifts_received_count BIGINT DEFAULT 0,
      coins BIGINT DEFAULT 0,
      topic VARCHAR(255) NOT NULL,
      username VARCHAR(50) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      token VARCHAR(255) NOT NULL,
      youtub VARCHAR(255) DEFAULT "",
      them VARCHAR(255) DEFAULT "",
      cover VARCHAR(255) DEFAULT "",
      loginG BOOLEAN DEFAULT false,
      muted BOOLEAN DEFAULT false,
      documentationc INTEGER DEFAULT 0,
	  lastssen TEXT,
	  joinuser TEXT)`;
        this._createTablePromise = this.dao.run(sql).then(() => {
            return this.ensureColumnExists("site_badge_id", "VARCHAR(255) DEFAULT ''").then(() => {
                return this.ensureColumnExists("site_badge", "TEXT");
            }).then(() => {
                return this.ensureColumnExists("gcol", "VARCHAR(255) DEFAULT '#FFFFFF'");
            }).then(() => {
                return this.ensureColumnExists("coins", "BIGINT DEFAULT 0");
            }).then(() => {
                return this.ensureColumnExists("wall_post_likes", "BIGINT DEFAULT 0");
            }).then(() => {
                return this.ensureColumnExists("gifts_received_count", "BIGINT DEFAULT 0");
            }).then(() => {
                return this.ensureColumnExists("gift_ico", "VARCHAR(255) DEFAULT ''");
            }).then(() => {
                return this.ensureColumnExists("last_eval_login_day", "VARCHAR(20) DEFAULT ''");
            }).then(() => {
                return this.ensureColumnExists("eval_awards_json", "TEXT");
            }).then(() => {
                return this.ensureColumnExists("auto_power", "VARCHAR(255) DEFAULT ''");
            }).then(() => {
                return this.dao.run("UPDATE users SET site_badge_id = '' WHERE site_badge_id IS NULL");
            }).then(() => {
                return this.dao.run("UPDATE users SET site_badge = '' WHERE site_badge IS NULL");
            }).then(() => {
                return this.dao.run("UPDATE users SET gcol = '#FFFFFF' WHERE gcol IS NULL OR gcol = ''");
            }).then(() => {
                return this.dao.run("UPDATE users SET coins = 0 WHERE coins IS NULL");
            }).then(() => {
                return this.dao.run("UPDATE users SET wall_post_likes = 0 WHERE wall_post_likes IS NULL");
            }).then(() => {
                return this.dao.run("UPDATE users SET gifts_received_count = 0 WHERE gifts_received_count IS NULL");
            }).then(() => {
                return this.dao.run(
                    `UPDATE users u
                     SET gifts_received_count = (
                       SELECT COUNT(*)
                       FROM gift_notifications gn
                       WHERE gn.to_uid = u.uid
                     )
                     WHERE COALESCE(u.gifts_received_count, 0) = 0`
                ).catch(() => true);
            }).then(() => {
                return this.dao.run("UPDATE users SET gift_ico = '' WHERE gift_ico IS NULL");
            }).then(() => {
                return this.ensureIndexExists("idx_users_uid", "uid", false);
            }).then(() => {
                return this.ensureIndexExists("idx_users_lid", "lid", false);
            }).then(() => {
                return this.ensureIndexExists("idx_users_token", "token", false);
            }).then(() => {
                return this.ensureIndexExists("idx_users_ip", "ip", false);
            }).then(() => {
                return this.ensureIndexExists("idx_users_fp", "fp", false);
            });
        }).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }
	

    create(data) {
        if (data) {
            CacheService.del('users:all:lite').catch(() => {});
            return this.dao.run("INSERT INTO users (documentationc,ip,fp,power,id,lid,uid,topic,username,password,token,joinuser) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", [data.documentationc,data.ip,data.fp,data.power,data.id, data.lid,data.uid, data.topic, data.username, data.password, data.token,data.joinuser]);
        }
    }

    delete(id) {
        CacheService.del('users:all:lite').catch(() => {});
        return this.dao.run(`DELETE FROM users WHERE idreg = ?`, [id]);
    }

    updateId(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET ip = ? , id = ? WHERE uid = ?`, [data.ip,data.id, data.uid]);
        }
    }
	
	   updatePic(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET pic = ? WHERE uid = ?`, [data.pic, data.uid]);
        }
    }	
    updatePich(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET pich = ? WHERE uid = ?`, [data.pich, data.uid]);
        }
    }	
	updateMsg(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET msg = ? WHERE uid = ?`, [data.msg, data.uid]);
        }
    }
	
	 updateIco(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET ico = ? WHERE uid = ?`, [data.ico, data.uid]);
        }
    }
    updateGiftIco(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET gift_ico = ? WHERE uid = ?`, [data.gift_ico, data.uid]);
        }
    }
    updatethem(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET them = ? WHERE uid = ?`, [data.them, data.uid]);
        }
    }
    updatecover(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET cover = ? WHERE uid = ?`, [data.cover, data.uid]);
        }
    }
		   updateName(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET topic = ? WHERE uid = ?`, [data.topic, data.uid]);
        }
    }
	
		   updatelike(data) {
        if (data) {
            if (typeof data.evaluation === "undefined") {
                return this.dao.run(`UPDATE users SET rep = ? WHERE uid = ?`, [data.rep, data.uid]);
            }
            return this.dao.run(`UPDATE users SET rep = ? , evaluation = ? WHERE uid = ?`, [data.rep,data.evaluation, data.uid]);
        }
    }		

	updatelikeI(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET rep = ? WHERE idreg = ?`, [data.rep, data.idreg]);
        }
    }
    updateCoins(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET coins = ? WHERE uid = ?`, [data.coins, data.uid]);
        }
    }
    updateCoinsI(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET coins = ? WHERE idreg = ?`, [data.coins, data.idreg]);
        }
    }
    incrementWallPostLikes(uid, amount) {
        const delta = Math.max(1, parseInt(amount, 10) || 1);
        return this.ensureColumnExists("wall_post_likes", "BIGINT DEFAULT 0").then(() => {
            return this.dao.run(`UPDATE users SET wall_post_likes = COALESCE(wall_post_likes, 0) + ? WHERE uid = ?`, [delta, uid]);
        });
    }
    updateEvaluationLoginDay(data) {
        if (data) {
            return this.ensureColumnExists("eval_awards_json", "TEXT").then(() => {
                return this.dao.run(`UPDATE users SET evaluation = ? , last_eval_login_day = ? , eval_awards_json = ? WHERE uid = ?`, [data.evaluation, data.last_eval_login_day, data.eval_awards_json || "{}", data.uid]);
            });
        }
    }

    updateEvaluationState(data) {
        if (data) {
            return this.ensureColumnExists("eval_awards_json", "TEXT").then(() => {
                return this.dao.run(`UPDATE users SET rep = ? , evaluation = ? , eval_awards_json = ? WHERE uid = ?`, [data.rep, data.evaluation, data.eval_awards_json || "{}", data.uid]);
            });
        }
    }
	
	updatePass(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET password = ? WHERE idreg = ?`, [data.password, data.idreg]);
        }
    }	
	
	updateMute(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET muted = ? WHERE idreg = ?`, [data.muted, data.idreg]);
        }
    }
	
	updatePower(data) {
        if (data) {
            CacheService.del('users:all:lite').catch(() => {});
            return this.dao.run(`UPDATE users SET power = ? , auto_power = '' WHERE idreg = ?`, [data.power, data.idreg]);
        }
    }

    updateAutoPower(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET power = ? , auto_power = ? WHERE uid = ?`, [data.power, data.auto_power, data.uid]);
        }
    }

  updateDL(data) {
        if (data) {
            CacheService.del('users:all:lite').catch(() => {});
            return this.dao.run(`UPDATE users SET documentationc = ? , loginG = ? WHERE idreg = ?`, [data.documentationc,data.loginG , data.id]);
        }
    }  
	
	updatedoc(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET documentationc = ? WHERE username = ?`, [data.documentationc, data.id]);
        }
    }
	
	  updateTokenAndSeen(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET token = ? , lastssen = ? , ip = ? , fp = ? WHERE uid = ?`, [data.token,data.lastssen,data.ip,data.fp,data.uid]);
        }
    }
	
	  updateSeenOnly(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET lastssen = ? , ip = ? , fp = ? WHERE uid = ?`, [data.lastssen,data.ip,data.fp,data.uid]);
        }
    }
	
	
								
	updateprofile(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET bg = ? , gcol = ? , ucol = ? , topic = ? , mcol = ? , pic = ? , msg = ? , youtub = ? WHERE uid = ?`, 
			[data.bg,data.gcol,data.ucol,data.topic,data.mcol,data.pic,data.msg,data.yp,data.uid]
			).catch((err) => {
                if (err && (err.code === "ER_BAD_FIELD_ERROR" || Number(err.errno) === 1054)) {
                    return this.ensureColumnExists("gcol", "VARCHAR(255) DEFAULT '#FFFFFF'").then(() => {
                        return this.dao.run(`UPDATE users SET bg = ? , gcol = ? , ucol = ? , topic = ? , mcol = ? , pic = ? , msg = ? , youtub = ? WHERE uid = ?`, 
			                [data.bg,data.gcol,data.ucol,data.topic,data.mcol,data.pic,data.msg,data.yp,data.uid]
			            );
                    });
                }
                throw err;
            });
        }
    }
    updateSiteBadge(data) {
        if (data) {
            return this.dao.run(`UPDATE users SET site_badge_id = ? , site_badge = ? WHERE uid = ?`, [data.site_badge_id, data.site_badge, data.uid]).catch((err) => {
                if (err && (err.code === "ER_BAD_FIELD_ERROR" || Number(err.errno) === 1054)) {
                    return this.ensureColumnExists("site_badge_id", "VARCHAR(255) DEFAULT ''").then(() => {
                        return this.ensureColumnExists("site_badge", "TEXT");
                    }).then(() => {
                        return this.dao.run(`UPDATE users SET site_badge_id = ? , site_badge = ? WHERE uid = ?`, [data.site_badge_id, data.site_badge, data.uid]);
                    });
                }
                throw err;
            });
        }
    }

    async getById(id) {
        const cacheKey = `user:idreg:${id}`;
        let user = await CacheService.get(cacheKey);
        if (user) return user;
        user = await this.dao.get(`SELECT * FROM users WHERE idreg = ?`, [id]);
        if (user) await CacheService.set(cacheKey, user, 3);
        return user;
    }
	
    async getByLid(lid) {
        const cacheKey = `user:lid:${lid}`;
        let user = await CacheService.get(cacheKey);
        if (user) return user;
        user = await this.dao.get(`SELECT * FROM users WHERE lid = ?`, [lid]);
        if (user) await CacheService.set(cacheKey, user, 3);
        return user;
    }
	
    async getByToken(token) {
        const cacheKey = `user:token:${token}`;
        let user = await CacheService.get(cacheKey);
        if (user) return user;
        user = await this.dao.get(`SELECT * FROM users WHERE token = ?`, [token]);
        if (user) await CacheService.set(cacheKey, user, 3);
        return user;
    }

    getAccount(username, password) {
        return this.dao.get(`SELECT * FROM users WHERE username = ? AND password = ?`, [username, password]);
    }

    async getByUserName(username) {
        const cacheKey = `user:username:${username}`;
        let user = await CacheService.get(cacheKey);
        if (user) return user;
        user = await this.dao.get(`SELECT * FROM users WHERE username = ?`, [username]);
        if (user) await CacheService.set(cacheKey, user, 3);
        return user;
    }
	
    getByTopic(topic) {
        return this.dao.get(`SELECT * FROM users WHERE topic = ?`, [topic]);
    }

    async getByUid(uid) {
        const cacheKey = `user:uid:${uid}`;
        let user = await CacheService.get(cacheKey);
        if (user) return user;
        user = await this.dao.get(`SELECT * FROM users WHERE uid = ?`, [uid]);
        if (user) await CacheService.set(cacheKey, user, 3);
        return user;
    }

    searchMailTargets(keyword, excludeUid, limit) {
        const safeKeyword = String(keyword || "").trim();
        const safeExcludeUid = String(excludeUid || "").trim();
        const lim = Math.min(20, Math.max(1, parseInt(limit, 10) || 8));
        if (!safeKeyword) {
            return Promise.resolve([]);
        }
        return this.dao.all(
            `SELECT uid,username,topic,pic,site_badge_id,site_badge
             FROM users
             WHERE uid <> ?
               AND (username LIKE ? OR topic LIKE ?)
             ORDER BY
               CASE
                 WHEN username = ? THEN 0
                 WHEN topic = ? THEN 1
                 WHEN username LIKE ? THEN 2
                 WHEN topic LIKE ? THEN 3
                 ELSE 4
               END,
               topic ASC
             LIMIT ${lim}`,
            [
                safeExcludeUid,
                "%" + safeKeyword + "%",
                "%" + safeKeyword + "%",
                safeKeyword,
                safeKeyword,
                safeKeyword + "%",
                safeKeyword + "%"
            ]
        ).catch((err) => {
            if (err && (err.code === "ER_BAD_FIELD_ERROR" || Number(err.errno) === 1054)) {
                return this.dao.all(
                    `SELECT uid,username,topic,pic,'' AS site_badge_id,'' AS site_badge
                     FROM users
                     WHERE uid <> ?
                       AND (username LIKE ? OR topic LIKE ?)
                     ORDER BY
                       CASE
                         WHEN username = ? THEN 0
                         WHEN topic = ? THEN 1
                         WHEN username LIKE ? THEN 2
                         WHEN topic LIKE ? THEN 3
                         ELSE 4
                       END,
                       topic ASC
                     LIMIT ${lim}`,
                    [
                        safeExcludeUid,
                        "%" + safeKeyword + "%",
                        "%" + safeKeyword + "%",
                        safeKeyword,
                        safeKeyword,
                        safeKeyword + "%",
                        safeKeyword + "%"
                    ]
                );
            }
            throw err;
        });
    }
	
	getByFP(fp) {
        return this.dao.get(`SELECT * FROM users WHERE ip = ?`, [fp]);
    }

    async getAll() {
        const cacheKey = 'users:all:lite';
        const cached = await CacheService.get(cacheKey);
        if (cached) return cached;

        const results = await this.dao.all(`SELECT site_badge_id,site_badge,lastssen,documentationc,joinuser,loginG,username,topic,pic,rep,power,fp,id,ip,uid,idreg FROM users`).catch(async (err) => {
            if (err && (err.code === "ER_BAD_FIELD_ERROR" || Number(err.errno) === 1054)) {
                const rows = await this.dao.all(`SELECT lastssen,documentationc,joinuser,loginG,username,topic,pic,rep,power,fp,id,ip,uid,idreg FROM users`);
                return (rows || []).map((row) => {
                    row.site_badge_id = "";
                    row.site_badge = "";
                    return row;
                });
            }
            throw err;
        });

        await CacheService.set(cacheKey, results, 60); // Cache for 1 minute
        return results;
    }
	
	dtl() {
        return this.dao.run(`DELETE FROM users`)
    }

    getTop() {
        return this.dao.all(`SELECT evaluation,topic,pic FROM users ORDER BY evaluation DESC LIMIT 10`);
    }

    getBy(data) {
		if(data){
        return this.dao.all(`SELECT site_badge_id,site_badge,muted,lastssen,documentationc,evaluation,joinuser,loginG,username,topic,rep,power,fp,ip,idreg FROM users WHERE ip LIKE ? OR fp LIKE ? OR username LIKE ? OR topic lIKE ?`,['%'+data.ip+'%','%'+data.ip+'%','%'+data.ip+'%','%'+data.ip+'%']).catch((err) => {
            if (err && (err.code === "ER_BAD_FIELD_ERROR" || Number(err.errno) === 1054)) {
                return this.dao.all(`SELECT muted,lastssen,documentationc,evaluation,joinuser,loginG,username,topic,rep,power,fp,ip,idreg FROM users WHERE ip LIKE ? OR fp LIKE ? OR username LIKE ? OR topic lIKE ?`,['%'+data.ip+'%','%'+data.ip+'%','%'+data.ip+'%','%'+data.ip+'%']).then((rows) => {
                    return (rows || []).map((row) => {
                        row.site_badge_id = "";
                        row.site_badge = "";
                        return row;
                    });
                });
            }
            throw err;
        });
		};
    }
}

module.exports = GetUsers;
