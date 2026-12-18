package tn.aiautoexpert.claims.domain;

/**
 * Statut d'un dossier d'expertise.
 * Les transitions autorisées seront définies dans le module workflows (P1-08).
 */
public enum ClaimStatus {
    /** Dossier reçu, pas encore traité. */
    NEW,
    /** En attente de la visite de l'expert. */
    VISIT_PENDING,
    /** Visite et constat des dégâts en cours. */
    INSPECTION,
    /** En attente de pièces (devis, facture, carte grise...). */
    DOCUMENTS_PENDING,
    /** Chiffrage et contrôle par l'expert. */
    EXPERTISE,
    /** Rapport rédigé, à valider par l'expert. */
    REPORT_TO_VALIDATE,
    /** Rapport envoyé à l'assureur. */
    REPORT_SENT,
    /** Dossier terminé. */
    CLOSED,
    /** Dossier mis en pause. */
    SUSPENDED,
    /** Dossier annulé. */
    CANCELLED;

    /** Un dossier fermé ou annulé ne bouge plus. */
    public boolean isFinal() {
        return this == CLOSED || this == CANCELLED;
    }
}
