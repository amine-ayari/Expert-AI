-- Registre des événements Spring Modulith (outbox interne) : un événement est
-- enregistré dans la même transaction que la donnée, puis traité, même après un redémarrage.
-- Schéma officiel spring-modulith-events-jdbc 2.2 (v2, PostgreSQL).

CREATE TABLE IF NOT EXISTS event_publication
(
  id                     uuid        NOT NULL,
  listener_id            text        NOT NULL,
  event_type             text        NOT NULL,
  serialized_event       text        NOT NULL,
  publication_date       timestamptz NOT NULL,
  completion_date        timestamptz,
  status                 text,
  completion_attempts    int,
  last_resubmission_date timestamptz,
  PRIMARY KEY (id)
);

CREATE INDEX IF NOT EXISTS event_publication_serialized_event_hash_idx
  ON event_publication USING hash (serialized_event);

-- Les événements non traités sont ceux qu'on relit : index partiel.
CREATE INDEX IF NOT EXISTS event_publication_incomplete_idx
  ON event_publication (publication_date)
  WHERE completion_date IS NULL;
