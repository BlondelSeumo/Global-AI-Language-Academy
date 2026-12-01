CREATE TABLE IF NOT EXISTS languages (code text PRIMARY KEY, name text NOT NULL, abbreviation text NOT NULL);
CREATE TABLE IF NOT EXISTS levels (code text PRIMARY KEY, position integer NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS lessons (id text PRIMARY KEY, language text NOT NULL REFERENCES languages(code), level text NOT NULL REFERENCES levels(code), position integer NOT NULL, content jsonb NOT NULL, translations jsonb NOT NULL, expanded jsonb, UNIQUE(language,level,position));
CREATE TABLE IF NOT EXISTS curriculum_assets (name text PRIMARY KEY, content jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS student_profiles (id uuid PRIMARY KEY, profile jsonb NOT NULL CHECK(jsonb_typeof(profile)='object'), updated_at timestamptz NOT NULL DEFAULT now());
