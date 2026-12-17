-- CREATE TABLE IF NOT EXISTS users (
--     id SERIAL PRIMARY KEY,
--     name VARCHAR(100) NOT NULL,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
--
-- CREATE TABLE IF NOT EXISTS groups(
--     id SERIAL PRIMARY KEY,
--     name VARCHAR(100) NOT NULL,
--     created_by INTEGER NOT NULL REFERENCES users(id),
--     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
--
-- CREATE TABLE IF NOT EXISTS group_members(
--     group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
--     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--     joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
--     PRIMARY KEY(group_id, user_id)
-- );
--
-- CREATE TABLE IF NOT EXISTS expenses(
--     id SERIAL PRIMARY KEY,
--     group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
--     paid_by INTEGER NOT NULL REFERENCES users(id),
--     amount_cents BEGINT NOT NULL CHECK (amount_cents>0),
--     description VARCHAR(255),
--     currency CHAR(3) NOT NULL DEFAULT 'USD',
--     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
--
-- CREATE TABLE IF NOT EXISTS expense_splits(
--     id SERIAL PRIMARY KEY,
--     expense_id INTEGER NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
--     amount_owed BIGINT NOT NULL CHECK (amount_owed>=0),
--     UNIQUE (expense_id, user_id)
-- );
--
-- CREATE TABLE IF NOT EXISTS settlements(
--     id SERIAL PRIMARY KEY,
--     group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
--     from_user INTEGER NOT NULL REFERENCES users(id),
--     to_user INTEGER NOT NULL REFERENCES users(id),
--     amount_cents BIGINT  NOT NULL CHECK (amount_cents>0),
--     settled BOOLEAN NOT NULL DEFAULT false,
--     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
--     settled_at TIMESTAMPTZ,
--     CHECK (from_user <> to_user)
-- );
--
-- CREATE INDEX IF NOT EXISTS idx_expenses_group ON expenses(group_id);
-- CREATE INDEX IF NOT EXISTS idx_splits_expense ON expense_splits(expense_id);
-- CREATE INDEX IF NOT EXISTS idx_settlements_group ON settlements(group_id);

CREATE TABLE IF NOT EXISTS users (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS groups (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    created_by  INTEGER NOT NULL REFERENCES users(id),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE groups ADD COLUMN IF NOT EXISTS emoji VARCHAR(8) NOT NULL DEFAULT '🧾';
ALTER TABLE groups ADD COLUMN IF NOT EXISTS theme_color VARCHAR(20) NOT NULL DEFAULT '#6C5CE7';

CREATE TABLE IF NOT EXISTS group_members (
    group_id    INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (group_id, user_id)
);

CREATE TABLE IF NOT EXISTS expenses (
    id           SERIAL PRIMARY KEY,
    group_id     INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    paid_by      INTEGER NOT NULL REFERENCES users(id),
    amount_cents BIGINT NOT NULL CHECK (amount_cents > 0),
    description  VARCHAR(255),
    currency     CHAR(3) NOT NULL DEFAULT 'USD',
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE expenses ADD COLUMN IF NOT EXISTS category VARCHAR(50) NOT NULL DEFAULT 'other';
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE TABLE IF NOT EXISTS expense_splits (
    id             SERIAL PRIMARY KEY,
    expense_id     INTEGER NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
    user_id        INTEGER NOT NULL REFERENCES users(id),
    amount_owed    BIGINT NOT NULL CHECK (amount_owed >= 0),
    UNIQUE (expense_id, user_id)
);

CREATE TABLE IF NOT EXISTS settlements (
    id          SERIAL PRIMARY KEY,
    group_id    INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    from_user   INTEGER NOT NULL REFERENCES users(id),
    to_user     INTEGER NOT NULL REFERENCES users(id),
    amount_cents BIGINT NOT NULL CHECK (amount_cents > 0),
    settled     BOOLEAN NOT NULL DEFAULT false,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    settled_at  TIMESTAMPTZ,
    CHECK (from_user <> to_user)
);

CREATE INDEX IF NOT EXISTS idx_expenses_group ON expenses(group_id);
CREATE INDEX IF NOT EXISTS idx_splits_expense ON expense_splits(expense_id);
CREATE INDEX IF NOT EXISTS idx_settlements_group ON settlements(group_id);
