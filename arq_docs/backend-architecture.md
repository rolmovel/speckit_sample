# Arquitectura Backend — Versión Base y Cerrada

Breve referencia cerrada para guiar desarrollos backend: decisiones fijas, convenciones obligatorias y prácticas mínimas.

1) Principio único
- API-First y contratos firmes (OpenAPI v3). Cambios a contrato requieren versión nueva.

2) Estructura obligatoria
- `api/` (especificaciones OpenAPI y clientes generados)
- `src/controllers` (validación y mapeo de entradas)
- `src/services` (orquestación de casos de uso)
- `src/domain` (reglas de negocio puras)
- `src/repos` (interfaces) y `infra/` (implementaciones: DB, cache, colas)

3) Persistencia
- Base relacional principal (PostgreSQL). Migraciones obligatorias (versionadas).
- Cache Redis para lecturas; nunca fuente de verdad.

4) Seguridad (mandatorio)
- Autenticación central (OAuth2/OpenID Connect). JWT firmado; rotación de claves.
- Validación de entrada en borde y escape/sanitización.
- Secretos en vault; nunca en código ni en repositorios.

5) Observabilidad mínima
- Logs estructurados con `trace_id`.
- Métricas básicas (request_count, error_count, latency) expuestas para Prometheus.
- Trazas distribuidas activadas (OpenTelemetry) en paths críticos.

6) Resiliencia y rendimiento
- Timeouts y retries con backoff en llamadas externas.
- Circuit breaker en dependencias inestables.
- Límites de recursos y pruebas de carga básicas antes de release.

7) Testing y calidad

10) Microservicios y stack Spring (prescriptivo)
 - Arquitectura: microservicios independientes desplegados como contenedores en Kubernetes. Cada servicio:
	 - Tiene un único bounded context y responsabilidad clara.
	 - Expone contrato OpenAPI; no exponer internals.
	 - Incluye health checks y readiness probes (Actuator).

 - Comunicación:
	 - Sincrónica: HTTP/REST (JSON) o gRPC para latencia crítica.
	 - Asincrónica: eventos mediante Kafka (preferible para integración entre servicios).
	 - Evitar chatty-communication; diseñar agregadores/orquestadores cuando sea necesario.

 - Configuración y descubrimiento:
	 - Config central (Spring Cloud Config o equivalente) para parámetros fuera del código.
	 - Service discovery opcional; preferir DNS+Kubernetes services cuando sea posible.

 - Resiliencia y patterns:
	 - Circuit breaker (Resilience4j), retries con backoff y timeouts claros.
	 - Bulkheads y límites de concurrencia para aislar fallos.

 - Observabilidad:
	 - Micrometer para métricas, OpenTelemetry para trazas.
	 - Integrar con logging correlacionado (trace_id).

 - Seguridad:
	 - Autenticación delegada (OAuth2/OIDC), autorización por scopes/roles.
	 - Comunicación interna cifrada y mTLS opcional en infra crítica.

 - Persistencia:
	 - Cada servicio es dueño de su esquema/BD; uso de eventos para sincronización eventual.

 - Stack Spring recomendado (prescriptivo):
	 - Spring Boot: 3.x (usar la última versión de parche compatible con la plataforma de despliegue).
	 - Spring Framework: 6.x (compatibilidad con Spring Boot 3.x).
	 - Spring Security: 6.x.
	 - Spring Data (JPA): compatible con Hibernate 6.x.
	 - Spring Kafka para integración con Kafka.
	 - Resilience4j para tolerancia a fallos.
	 - Micrometer + OpenTelemetry auto-instrumentation para observabilidad.

 - Versionado de librerías: fijar versiones mayores estables y mantener actualizaciones de parche en CI. Priorizar compatibilidad entre Spring Boot y Spring Cloud (usar la release train que coincide con la versión de Boot).
 - Versionado de librerías: fijar versiones mayores estables y mantener actualizaciones de parche en CI. Priorizar compatibilidad entre Spring Boot y Spring Cloud (usar la release train que coincide con la versión de Boot).

11) Arquitectura Hexagonal (obligatoria)
- Principio: mantener el núcleo de dominio puro y libre de dependencias de infraestructura.

- Estructura de carpetas obligatoria (ejemplo):
	- `src/domain` — entidades, value objects y excepciones.
	- `src/application` — casos de uso (services/use-cases) que orquestan lógica del dominio.
	- `src/ports` — interfaces (inbound/outbound) que definen contratos del núcleo.
	- `src/adapters/inbound` — adaptadores de entrada (REST controllers, gRPC, mappers de entrada).
	- `src/adapters/outbound` — adaptadores de salida (repositories, producers, gateways).
	- `src/infra` — configuración, wiring, clientes externos y utilidades infra.

- Reglas de implementación (mandatorias):
	- El `domain` y `application` no importan frameworks: cero dependencias de Spring u otras infra.
	- Definir puertos (interfaces) en `src/ports`; los adaptadores los implementan.
	- Los adaptadores usan inyección de dependencias y anotaciones Spring (`@Component`, `@Service`, `@Repository`) solo fuera del núcleo.
	- Mapeo de DTOs y validaciones en adaptadores; usar `MapStruct` o mappers explícitos.
	- Usar constructor injection para facilitar tests y claridad de dependencias.

- Tests y CI:
	- Tests unitarios destinados al dominio y casos de uso (sin infra).
	- Tests de integración que incluyan adaptadores concretos con `Testcontainers` para DB/Kafka.
	- Validar contratos OpenAPI en CI y tests de contrato para comunicaciones entre servicios.

- Mapeo con Spring:
	- Controllers en `adapters.inbound` con `@RestController` y validación `@Validated`.
	- Repositorios concretos en `adapters.outbound` con `@Repository` y Spring Data cuando corresponda.
	- Beans de wiring y configuración en `infra` (`@Configuration`).

- Librerías y herramientas recomendadas para hexagonal con Spring:
	- MapStruct (mapeo DTO↔Entidad),
	- Testcontainers (tests de integración reproducibles),
	- Flyway/Liquibase (migraciones versionadas),
	- JUnit 5, Mockito, AssertJ (testing).

- Convenciones para agentes:
	- Generar primero las interfaces de `ports` y los tests del dominio antes de implementar adaptadores.
	- Incluir un `README.md` mínimo por servicio que describa puertos, adaptadores y pasos para ejecutar pruebas.

Versión breve y prescriptiva para usar como base en desarrollos automáticos y revisiones.
