const cache = require('../database/cache');

class GetRooms {
    constructor(dao) {
        this.dao = dao
        this._createTablePromise = null;
        this._invalidateCache = async () => {
            await Promise.all([
                cache.del('rooms:all'),
                cache.del('rooms:allWith')
            ]).catch(err => console.error('[Cache:Rooms] Invalidation Error:', err));
        };
    }

    ensureColumnExists(columnName, columnDefinition) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'rooms' AND COLUMN_NAME = ?";
        return this.dao.get(checkSql, [columnName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            return this.dao.run("ALTER TABLE rooms ADD COLUMN " + columnName + " " + columnDefinition).catch((err) => {
                // Safe against parallel startup calls attempting the same migration.
                if (err && (err.code === "ER_DUP_FIELDNAME" || Number(err.errno) === 1060)) {
                    return true;
                }
                throw err;
            });
        });
    }

	// ALTER TABLE rooms ADD COLUMN rmli INTEGER DEFAULT 0 AFTER topic;
    createTable() {
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        const sql = `
    CREATE TABLE IF NOT EXISTS rooms (
      idroom INTEGER PRIMARY KEY AUTO_INCREMENT,
      about VARCHAR(255),
      user VARCHAR(255),
      pass VARCHAR(255),
      id VARCHAR(255),
      owner VARCHAR(255),
      topic VARCHAR(255),
	  pic VARCHAR(255),
	  rmli INTEGER DEFAULT 0,
      mic INTEGER DEFAULT 0,
      stage_count INTEGER DEFAULT 5,
      stage_state TEXT,
      message_mode VARCHAR(16) DEFAULT 'real',
      welcome VARCHAR(255),
      broadcast BOOLEAN DEFAULT false,
      deleted BOOLEAN DEFAULT false,
      needpass BOOLEAN DEFAULT false,
      room_owner_meta TEXT,
      color VARCHAR(255) DEFAULT "#000000",
	  max INTEGER DEFAULT 0)`;
        this._createTablePromise = this.dao.run(sql).then(() => {
            return Promise.all([
                this.ensureColumnExists("stage_count", "INTEGER DEFAULT 5"),
                this.ensureColumnExists("stage_state", "TEXT"),
                this.ensureColumnExists("room_owner_meta", "TEXT"),
                this.ensureColumnExists("message_mode", "VARCHAR(16) DEFAULT 'real'")
            ]).then(() => {
                return Promise.all([
                    this.dao.run("UPDATE rooms SET stage_count = IFNULL(mic,5)"),
                    this.dao.run("UPDATE rooms SET stage_state = '{}' WHERE stage_state IS NULL OR stage_state = ''"),
                    this.dao.run("UPDATE rooms SET owner = '#1' WHERE owner IS NULL OR owner = ''"),
                    this.dao.run("UPDATE rooms SET room_owner_meta = '{\"ownerId\":\"#1\",\"ownerUser\":\"system\",\"ownerTopic\":\"System\",\"badge_id\":\"\",\"badge\":{\"name\":\"\",\"bg\":\"\",\"icon\":\"\"},\"assignments\":[]}' WHERE room_owner_meta IS NULL OR room_owner_meta = ''"),
                    this.dao.run("UPDATE rooms SET message_mode = 'real' WHERE message_mode IS NULL OR message_mode = ''")
                ]);
            });
        }).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }

    create(data) {
		if(data){
        this._invalidateCache();
        return this.dao.run(
            'INSERT INTO rooms (id,about,user,pass,owner,topic,pic,welcome,deleted,needpass,color,max,mic,stage_count,stage_state,message_mode,rmli,broadcast,room_owner_meta) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                data.id,
                data.about,
                data.user,
                data.pass,
                data.owner,
                data.topic,
                data.pic,
                data.welcome,
                data.deleted,
                data.needpass,
                data.color,
                data.max,
                data.mic,
                data.stage_count,
                data.stage_state,
                data.message_mode,
                data.rmli,
                data.broadcast,
                data.room_owner_meta
            ]);
		};
    }



  async getAllWith() {
        const cacheKey = 'rooms:allWith';
        const cached = await cache.get(cacheKey);
        if (cached) return cached;

        const results = await this.dao.all(`SELECT about,deleted,id,max,needpass,color,owner,pic,topic,welcome,mic,stage_count,stage_state,message_mode,broadcast,rmli,room_owner_meta FROM rooms`);
        await cache.set(cacheKey, results, 60); // Cache for 1 minute
        return results;
    }
   
    delete(id) {
        this._invalidateCache();
        return this.dao.run(
                `DELETE FROM rooms WHERE id = ?`,
            [id]
        )
    }

    getById(id) {
        return this.dao.get(
                `SELECT * FROM rooms WHERE id = ?`,
            [id])
    }
	
	   getByMId(id) {
        return this.dao.get(
                `SELECT * FROM rooms WHERE id = ?`,
            [id])
    }
	
	updateRoom(data) {
        if (data) {
            this._invalidateCache();
            return this.dao.run(`UPDATE rooms SET topic = ? , owner = ?, broadcast = ?, color = ?, about = ? , welcome = ? , pass = ? , needpass = ? , mic = ? , stage_count = ?, stage_state = ?, max = ?, message_mode = ?, rmli = ?, room_owner_meta = ? WHERE id = ?`, 
			[
                data.topic,
                data.owner,
                data.broadcast,
                data.color,
                data.about,
                data.welcome,
                data.pass,
                data.needpass,
                data.mic,
                data.stage_count,
                data.stage_state,
                data.max,
                data.message_mode,
                data.rmli,
                data.room_owner_meta,
                data.id
            ]
			);
        }
    }	
	
	
		updatePass(data) {
        if (data) {
            this._invalidateCache();
            return this.dao.run(`UPDATE rooms SET pass = ? , needpass = ? WHERE id = ?`, 
			[data.pass,data.needpass,data.id]
			);
        }
    }	
		updatePic(data) {
        if (data) {
            this._invalidateCache();
            return this.dao.run(`UPDATE rooms SET pic = ? WHERE id = ?`, 
			[data.pic,data.id]
			);
        }
    }	
	
	
	  getByName(topic) {
        return this.dao.get(
                `SELECT * FROM rooms WHERE topic = ?`,
            [topic])
    }
	
		
	dtl() {
        this._invalidateCache();
        return this.dao.run(`DELETE FROM rooms`)
    }

    async getAll() {
        const cacheKey = 'rooms:all';
        const cached = await cache.get(cacheKey);
        if (cached) return cached;

        const results = await this.dao.all(`SELECT * FROM rooms`);
        await cache.set(cacheKey, results, 60); // Cache for 1 minute
        return results;
    }

}

module.exports = GetRooms;
