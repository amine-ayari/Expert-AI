package tn.aiautoexpert;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.postgresql.PostgreSQLContainer;

/**
 * Démarre l'application complète sur un vrai PostgreSQL.
 * Ignoré sur un poste sans Docker ; toujours exécuté en CI.
 */
@SpringBootTest
@Testcontainers(disabledWithoutDocker = true)
class AiAutoExpertApplicationTests {

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18-alpine");

    @Test
    void contextLoads() {
    }

}
