package tn.aiautoexpert;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

/**
 * Échoue si un module dépend d'un autre en dehors de son API publique.
 */
class ModularityTests {

    private final ApplicationModules modules = ApplicationModules.of(AiAutoExpertApplication.class);

    @Test
    void verifiesModularStructure() {
        modules.verify();
    }

}
