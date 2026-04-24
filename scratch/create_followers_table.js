const AppDataBase = require('../database/database');
const db = new AppDataBase();

const createTableSql = `
CREATE TABLE IF NOT EXISTS followers (
  id int NOT NULL AUTO_INCREMENT,
  follower_id varchar(255) NOT NULL,
  following_id varchar(255) NOT NULL,
  created_at bigint NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY follower_following (follower_id, following_id),
  KEY idx_follower (follower_id),
  KEY idx_following (following_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

db.run(createTableSql)
    .then(() => {
        console.log("Followers table ensured.");
        process.exit(0);
    })
    .catch((err) => {
        console.error("Error creating table:", err);
        process.exit(1);
    });
