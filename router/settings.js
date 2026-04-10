class GetSetting {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }
    ensureColumnExists(columnName, columnDefinition) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'settings' AND COLUMN_NAME = ?";
        return this.dao.get(checkSql, [columnName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            return this.dao.run("ALTER TABLE settings ADD COLUMN " + columnName + " " + columnDefinition).catch((err) => {
                if (err && (err.code === "ER_DUP_FIELDNAME" || Number(err.errno) === 1060)) {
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
	    CREATE TABLE IF NOT EXISTS settings (
	      id INTEGER PRIMARY KEY AUTO_INCREMENT,
		  site TEXT,
	      dro3 TEXT,
	      them TEXT,
	      cover TEXT,
		  emo TEXT,
	      sico TEXT,
	      gifts_git TEXT,
	      gift_categories TEXT,
	      room_badges TEXT,
	      site_badges TEXT)`;
	        this._createTablePromise = this.dao.run(sql).then(() => {
	            return this.ensureColumnExists("gifts_git", "TEXT").then(() => {
	                return this.ensureColumnExists("gift_categories", "TEXT").then(() => {
	                return this.ensureColumnExists("room_badges", "TEXT").then(() => {
	                    return this.ensureColumnExists("site_badges", "TEXT").then(() => {
	                        return this.dao.run("UPDATE settings SET gifts_git = '[]' WHERE gifts_git IS NULL OR gifts_git = ''").then(() => {
	                            return this.dao.run("UPDATE settings SET gift_categories = '[\"افتراضي\"]' WHERE gift_categories IS NULL OR gift_categories = ''").then(() => {
	                            return this.dao.run("UPDATE settings SET room_badges = '[]' WHERE room_badges IS NULL OR room_badges = ''").then(() => {
	                                return this.dao.run("UPDATE settings SET site_badges = '[]' WHERE site_badges IS NULL OR site_badges = ''");
	                            });
	                            });
	                        });
	                    });
	                });
	                });
	            });
	        }).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }

	    create(data) {
			if(data){
	        return this.dao.run(
	            'INSERT INTO settings (site,dro3,them,cover,emo,sico,gifts_git,gift_categories) VALUES (?,?,?,?,?,?,?,?)',
	            [data.site,data.dro3,data.them,data.cover,data.emo,data.sico,data.gifts_git || "[]", data.gift_categories || "[\"افتراضي\"]"]);
			};
	    }
    
    
    updatethem(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET them = ? WHERE id = ?`, [data.them,data.id]);
        }
    }
    
    updatecover(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET cover = ? WHERE id = ?`, [data.cover,data.id]);
        }
    }
	
	updateDro3(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET dro3 = ? WHERE id = ?`, [data.dro3,data.id]);
        }
    }
	
	updateSico(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET sico = ? WHERE id = ?`, [data.sico,data.id]);
        }
    }
	
	updateSite(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET site = ? WHERE id = ?`, [data.site,data.id]);
        }
    }
	
	    updateEmo(data) {
	        if (data) {
	            return this.dao.run(`UPDATE settings SET emo = ? WHERE id = ?`, [data.emo,data.id]);
	        }
	    }
	    updateGiftsGit(data) {
	        if (data) {
	            return this.dao.run(`UPDATE settings SET gifts_git = ? WHERE id = ?`, [data.gifts_git, data.id]);
	        }
	    }
    updateGiftCategories(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET gift_categories = ? WHERE id = ?`, [data.gift_categories, data.id]);
        }
    }
    updateRoomBadges(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET room_badges = ? WHERE id = ?`, [data.room_badges, data.id]);
        }
    }
    updateSiteBadges(data) {
        if (data) {
            return this.dao.run(`UPDATE settings SET site_badges = ? WHERE id = ?`, [data.site_badges, data.id]);
        }
    }
	
	
	   getById(id) {
        return this.dao.get(
                `SELECT * FROM settings WHERE id = ?`,
            [id])
    }
	
    getAll() {
        return this.dao.all(`SELECT * FROM settings`);
    }
	
	
    delete(id) {
        return this.dao.run(`DELETE FROM settings WHERE id = ?`, [id]);
    }
	
	dtl() {
        return this.dao.run(`DELETE FROM settings`)
    }
	
}

module.exports = GetSetting;
