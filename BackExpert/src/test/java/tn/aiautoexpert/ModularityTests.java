package tn.aiautoexpert;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModule;
import org.springframework.modulith.core.ApplicationModules;

/**
 * Échoue si un module dépend d'un autre en dehors de son API publique
 * ou d'un module que son {@code package-info.java} n'autorise pas.
 */
class ModularityTests {

    private final ApplicationModules modules = ApplicationModules.of(AiAutoExpertApplication.class);

    @Test
    void verifiesModularStructure() {
        modules.verify();
    }

    @Test
    void detectsAllModules() {
        assertThat(modules.stream().map(ApplicationModule::getIdentifier).map(Object::toString))
            .contains("identity", "offices", "vehicles", "claims", "documents", "audit");
    }

}
