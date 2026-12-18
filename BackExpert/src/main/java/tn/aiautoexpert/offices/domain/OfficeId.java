package tn.aiautoexpert.offices.domain;

import java.util.Objects;
import java.util.UUID;

/** Identifiant d'un bureau d'expertise ; chaque bureau a sa propre base de données. */
public record OfficeId(UUID value) {

    public OfficeId {
        Objects.requireNonNull(value, "value");
    }

    public static OfficeId of(String value) {
        return new OfficeId(UUID.fromString(value));
    }

    @Override
    public String toString() {
        return value.toString();
    }

}
