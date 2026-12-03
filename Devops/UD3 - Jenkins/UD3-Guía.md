# UD3 - Jenkins

Guía práctica para aprender **Jenkins**, el servidor de automatización open source más utilizado para Integración Continua (CI) y Entrega Continua (CD).

**CI (Integración Continua)**

Cada vez que alguien sube cambios al repositorio (por ejemplo, un git push), un servidor como Jenkins compila el proyecto y ejecuta los tests automáticamente. El objetivo es detectar errores cuanto antes, en lugar de descubrirlos semanas después, cuando se juntan los cambios de todo el equipo. Si algo falla, el equipo lo ve al momento y lo arregla.

**CD (Entrega Continua o Despliegue Continuo)**

La sigla tiene dos significados, y conviene distinguirlos:

Continuous Delivery (Entrega Continua): tras pasar la CI, el código queda siempre listo para desplegarse, pero la salida a producción requiere una aprobación manual, un clic de una persona.

Continuous Deployment (Despliegue Continuo): va un paso más allá. Si todo pasa los tests, el código se despliega a producción automáticamente, sin intervención humana.

---

## 📑 Índice

1. [¿Qué es Jenkins?](#1-qué-es-jenkins)
2. [Conceptos clave](#2-conceptos-clave)
3. [Instalación](#3-instalación)
4. [Configuración inicial](#4-configuración-inicial)
5. [Tu primer Job (Freestyle)](#5-tu-primer-job-freestyle)
6. [Pipelines con Jenkinsfile](#6-pipelines-con-jenkinsfile)
7. [Integración con GitHub](#7-integración-con-github)
8. [Credenciales](#8-credenciales)
9. [Agentes (nodos)](#9-agentes-nodos)
10. [Plugins esenciales](#10-plugins-esenciales)
11. [Buenas prácticas](#11-buenas-prácticas)
12. [Solución de problemas](#12-solución-de-problemas)
13. [Recursos](#13-recursos)

---

## 1. ¿Qué es Jenkins?

Jenkins es un servidor de automatización escrito en Java que permite **construir, probar y desplegar** software de forma automática cada vez que cambia el código.

**Ventajas principales:**

- Gratuito y open source.
- Más de 1.800 plugins.
- Funciona en Windows, Linux y macOS.
- Soporta pipelines como código (`Jenkinsfile`).
- Escalable mediante agentes distribuidos.

**Flujo típico de CI/CD:**

![alt text](image.png)


---

## 2. Conceptos clave

![alt text](image-1.png)

| Concepto | Descripción | Ejemplo sencillo |
|----------|-------------|------------------|
| **Job / Project** | Tarea configurada que Jenkins ejecuta. | `Compilar-app` |
| **Build** | Una ejecución concreta de un job. | La ejecución número 15 de `Compilar-app`. |
| **Pipeline** | Conjunto de etapas automatizadas definidas como código. | Compilar, probar y desplegar una aplicación web. |
| **Jenkinsfile** | Archivo de texto que define el pipeline, versionado junto al código. | Un `Jenkinsfile` almacenado en el repositorio de Git. |
| **Stage** | Fase lógica del pipeline (build, test, deploy…). | El stage `Test` donde se ejecutan las pruebas. |
| **Step** | Acción individual dentro de un stage. | Ejecutar el comando `mvn test`. |
| **Agent / Node** | Máquina donde se ejecutan los builds. | Un nodo Windows o Linux configurado en Jenkins. |
| **Workspace** | Directorio de trabajo de un job en el agente. | `/var/jenkins/workspace/Compilar-app` |
| **Plugin** | Extensión que añade funcionalidades. | Plugin de Git para obtener el código del repositorio. |
| **Trigger** | Evento que lanza un build (push, cron, webhook…). | Ejecutar el job cada día a las 8:00. |

---

## 3. Instalación


### Opción A: Docker

```bash
docker run -d \
  --name jenkins \
  -p 8080:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  jenkins/jenkins:lts-jdk17
```

Ver la contraseña inicial:

```bash
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```


> 💡 Consulta siempre la [documentación oficial](https://www.jenkins.io/doc/book/installing/) por si las claves o repositorios han cambiado.

---

## 4. Configuración inicial

1. Abre `http://localhost:8080` en el navegador.
2. Pega la contraseña inicial de administrador.
3. Elige **Install suggested plugins**.
4. Crea tu usuario administrador.
5. Confirma la URL de Jenkins.

Ya estás dentro del **Dashboard**.

---

## 5. Tu primer Job (Freestyle)

1. **New Item** → nombre `hola-mundo` → **Freestyle project** → OK.
2. En **Build Steps** → **Execute shell**:

   ```bash
   echo "Hola desde Jenkins 👋"
   date
   whoami
   ```
3. **Save** → **Build Now**.
4. Haz clic en el build `#1` → **Console Output** para ver el resultado.

Los jobs Freestyle sirven para empezar, pero para proyectos reales se prefieren los **Pipelines**.

---

## 6. Pipelines con Jenkinsfile

Existen dos sintaxis: **Declarativa** (recomendada) y **Scripted**.

### Pipeline declarativo básico

```groovy
pipeline {
    // Ejecutar el pipeline en cualquier agente disponible
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Descargar en el agente la versión del repositorio asociada al build
                checkout scm
            }
        }
        stage('Build') {
            steps {
                // Mostrar un mensaje antes de iniciar la compilación
                echo 'Compilando...'
                // Ejecutar la tarea build definida en el Makefile
                sh 'make build'
            }
        }
        stage('Test') {
            steps {
                // Mostrar un mensaje antes de ejecutar las pruebas
                echo 'Ejecutando tests...'
                // Ejecutar las pruebas definidas en el Makefile
                sh 'make test'
            }
        }
        stage('Deploy') {
            when {
                // Ejecutar el despliegue solo en la rama main
                branch 'main'
            }
            steps {
                // Aquí se incluirían las órdenes reales de despliegue
                echo 'Desplegando...'
            }
        }
    }

    post {
        // Acciones que se ejecutan si todas las etapas terminan correctamente
        success { echo '✅ Pipeline completado' }
        // Acciones que se ejecutan si alguna etapa falla
        failure { echo '❌ El pipeline ha fallado' }
        // Acciones que se ejecutan siempre: limpia los archivos del workspace
        always  { cleanWs() }
    }
}
```

### Estructura de un Jenkinsfile

| Bloque | Función |
|--------|---------|
| `agent` | Dónde se ejecuta (`any`, `none`, `label`, `docker`). |
| `environment` | Variables de entorno. |
| `options` | Timeout, reintentos, retención de builds. |
| `parameters` | Parámetros que se piden al lanzar el build. |
| `triggers` | Disparadores (cron, pollSCM). |
| `stages` | Lista de etapas. |
| `post` | Acciones según el resultado. |

### Ejemplo completo con variables, parámetros y Docker

```groovy
pipeline {
    // Ejecutar el pipeline dentro de una imagen Docker con Node.js
    agent {
        docker { image 'node:20-alpine' }
    }

    options {
        // Cancelar la ejecución si supera 15 minutos
        timeout(time: 15, unit: 'MINUTES')
        // Conservar solo los 10 builds más recientes
        buildDiscarder(logRotator(numToKeepStr: '10'))
        // Añadir fecha y hora a las líneas de salida
        timestamps()
    }

    parameters {
        // Permitir seleccionar el entorno al iniciar el build
        choice(name: 'ENTORNO', choices: ['dev', 'staging', 'prod'], description: 'Entorno de despliegue')
        // Permitir activar o desactivar la ejecución de tests
        booleanParam(name: 'EJECUTAR_TESTS', defaultValue: true, description: '¿Ejecutar tests?')
    }

    environment {
        // Variables disponibles durante todo el pipeline
        APP_NAME = 'mi-app'
        CI = 'true'
    }

    stages {
        stage('Instalar dependencias') {
            steps {
                // Instalar exactamente las dependencias del package-lock.json
                sh 'npm ci'
            }
        }
        stage('Lint') {
            steps {
                // Comprobar el formato y las reglas de estilo del código
                sh 'npm run lint'
            }
        }
        stage('Tests') {
            // Ejecutar esta etapa solo si el parámetro EJECUTAR_TESTS es true
            when { expression { params.EJECUTAR_TESTS } }
            steps {
                sh 'npm test'
            }
            post {
                always {
                    // Recoger los informes XML de las pruebas
                    junit 'reports/**/*.xml'
                }
            }
        }
        stage('Build') {
            steps {
                // Crear los archivos finales de la aplicación
                sh 'npm run build'
                // Guardar los archivos generados y registrar sus huellas
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }
        stage('Deploy') {
            // Desplegar solamente si el pipeline corresponde a la rama main
            when { branch 'main' }
            steps {
                // Mostrar la aplicación y el entorno seleccionados
                echo "Desplegando ${APP_NAME} en ${params.ENTORNO}"
            }
        }
    }
}
```

### Stages en paralelo

```groovy
stage('Pruebas') {
    parallel {
        stage('Unitarias') {
            steps { sh 'npm run test:unit' }
        }
        stage('Integración') {
            steps { sh 'npm run test:integration' }
        }
    }
}
```

### Crear un pipeline en Jenkins

1. **New Item** → nombre → **Pipeline** → OK.
2. En **Pipeline** → Definition: **Pipeline script from SCM**.
3. SCM: **Git** → URL del repositorio.
4. Branch: `*/main`. Script Path: `Jenkinsfile`.
5. **Save** → **Build Now**.


---

## 7. Integración con GitHub

### Paso 1: Instalar plugins

- **GitHub Integration**
- **GitHub Branch Source**

*(Manage Jenkins → Plugins → Available plugins)*

### Paso 2: Webhook en GitHub

1. Repositorio → **Settings** → **Webhooks** → **Add webhook**.
2. **Payload URL**: `http://TU_SERVIDOR:8080/github-webhook/`
3. **Content type**: `application/json`
4. Evento: **Just the push event**.

> ⚠️ Jenkins debe ser accesible desde Internet. En local puedes usar [ngrok](https://ngrok.com/) o `smee.io`.

### Paso 3: Activar el trigger

En el job: **Build Triggers** → ✅ *GitHub hook trigger for GITScm polling*.

O en el Jenkinsfile:

```groovy
triggers {
    githubPush()
}
```

Ahora cada `git push` lanzará un build automáticamente.

---

## 8. Credenciales

**Manage Jenkins → Credentials → System → Global credentials → Add Credentials**

Tipos habituales:

- **Username with password**
- **Secret text** (tokens de API)
- **SSH Username with private key**
- **Secret file**

### Uso en un pipeline

```groovy
pipeline {
    // Ejecutar el pipeline en cualquier agente disponible
    agent any

    stages {
        stage('Usar credencial') {
            steps {
                // Obtener usuario y contraseña desde las credenciales de Jenkins, son de tipo Username whit password
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    // Usar las variables sin escribir la contraseña en el Jenkinsfile
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                }
            }
        }
    }
}
```

> 🔐 **Nunca** escribas contraseñas o tokens directamente en el Jenkinsfile.

---

## 9. Agentes (nodos)

Los agentes permiten repartir la carga y ejecutar builds en distintos sistemas operativos.

**Añadir un agente:**

1. **Manage Jenkins** → **Nodes** → **New Node**.
2. Nombre, tipo *Permanent Agent*. (En otro servidor disinto al servidor Jenkins)
3. Configura: directorio remoto, etiquetas (`linux`, `docker`), método de lanzamiento (SSH o JNLP).

**Usar un agente concreto:**

```groovy
pipeline {
    agent { label 'linux && docker' }
    stages {
        stage('Build') {
            steps { sh 'uname -a' }
        }
    }
}
```

> 💡 Buena práctica: deja el controlador sin ejecutores (`0 executors`) y ejecuta todo en agentes.

---

## 10. Plugins esenciales

| Plugin | Para qué sirve |
|--------|----------------|
| **Pipeline** | Soporte para Jenkinsfile. |
| **Git** | Integración con Git. |
| **GitHub Branch Source** | Multibranch + PRs de GitHub. |
| **Docker Pipeline** | Usar contenedores en pipelines. |
| **Credentials Binding** | Inyectar credenciales de forma segura. |
| **Blue Ocean** | Interfaz visual moderna para pipelines. |
| **JUnit** | Informes de tests. |
| **Warnings Next Generation** | Análisis estático de código. |
| **Slack Notification** | Avisos en Slack. |
| **Role-based Authorization Strategy** | Control de permisos por roles. |
| **Configuration as Code (JCasC)** | Configurar Jenkins mediante YAML. |

---
