class GetHistLetter {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }

    ensureColumn(columnName, columnDefinition) {
        const checkSql = `
      SELECT COUNT(*) AS count
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'histletter'
        AND COLUMN_NAME = ?`;
        return this.dao.get(checkSql, [columnName]).then((row) => {
            if (row && Number(row.count) > 0) {
                return true;
            }
            return this.dao.run("ALTER TABLE histletter ADD COLUMN " + columnName + " " + columnDefinition).catch(() => true);
        }).catch(() => true);
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS histletter (
      id INTEGER PRIMARY KEY AUTO_INCREMENT,
      ip VARCHAR(255),
      msg VARCHAR(255),
      topic VARCHAR(255),
      v VARCHAR(255),
      path VARCHAR(255),
      source VARCHAR(255),
      target VARCHAR(255),
      time VARCHAR(255))`;
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        this._createTablePromise = this.dao.run(sql).then(() => {
            return Promise.all([
                this.ensureColumn("path", "VARCHAR(255)"),
                this.ensureColumn("source", "VARCHAR(255)"),
                this.ensureColumn("target", "VARCHAR(255)"),
                this.ensureColumn("time", "VARCHAR(255)")
            ]);
        });
        return this._createTablePromise;
    }

    create(data) {
        if (data) {
            return this.createTable().then(() => {
                return this.dao.run("INSERT INTO histletter (ip,msg,topic,v,path,source,target,time) VALUES (?,?,?,?,?,?,?,?)", [data.ip, data.msg, data.topic, data.v, data.path || '', data.source || '', data.target || '', data.time || '']);
            });
        }
    }

    delete(id) {
        return this.dao.run(`DELETE FROM histletter WHERE id = ?`, [id]);
    }


    getById(id) {
        return this.dao.get(`SELECT * FROM histletter WHERE id = ?`, [id]);
    }
	
    deleteall() {
        return this.dao.run(`DELETE FROM histletter`)
    }


    getAll() {
        return this.createTable().then(() => {
            return this.dao.all(`SELECT * FROM histletter ORDER BY id DESC`);
        });
    }
	
}

module.exports = GetHistLetter;
