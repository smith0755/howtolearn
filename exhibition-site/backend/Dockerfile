FROM maven:3.9.6-eclipse-temurin-21 as build

# Build stage
WORKDIR /workspace
COPY pom.xml ./
COPY src ./src
RUN mvn -B -DskipTests clean package

FROM eclipse-temurin:21-jre
WORKDIR /app
# Copy the packaged jar from the build stage. Use a wildcard to match the artifact name.
COPY --from=build /workspace/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]