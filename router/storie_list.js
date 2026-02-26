class GetStorie {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS storie (
      id INTEGER PRIMARY KEY AUTO_INCREMENT,
      sid VARCHAR(255) DEFAULT "" ,
      photo VARCHAR(255) DEFAULT "" ,
      name VARCHAR(255) DEFAULT "" ,
      link VARCHAR(255) DEFAULT "" ,
      lastUpdated VARCHAR(255) DEFAULT "" ,
 
      item VARCHAR(2000) DEFAULT '[]',
      seen BOOLEAN DEFAULT false,
      currentPreview VARCHAR(2000) DEFAULT '[]')`;
   
        return this.dao.run(sql);
    }

    create(data) {
        if (data) {
            return this.dao.run("INSERT INTO storie (sid,photo,name,link,lastUpdated,item,seen,currentPreview) VALUES('"+data.sid+"','"+data.photo+"','"+data.name+"','"+data.link+"','"+data.lastup+"','"+data.item+"',"+data.seen+",'"+data.currentp+"')");
        }
    }
	
	
	updateStori(data) {
        if (data) {
            return this.dao.run(`UPDATE storie SET item = ? WHERE sid = ?`, [data.item,data.sid]);
        }
    }

    delete(data) {
        return this.dao.run(`DELETE FROM storie WHERE sid = ? and id=?`, [data.sid,data.id]);
    }
    deleteall() {
        return this.dao.run(`DELETE FROM storie `);
    }

    getById(data) {
        return this.dao.get(`SELECT * FROM storie WHERE sid = ?`, [data]);
    }

    getAll() {
        return this.dao.all(`SELECT * FROM storie`);
    }
}

module.exports = GetStorie;
