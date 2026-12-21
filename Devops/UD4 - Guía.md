# UD4 -  Ansible

## Índice

- [Casos de uso comunes de Ansible](#casos-de-uso-comunes-de-ansible)
- [Principios de diseño de Ansible](#principios-de-diseño-de-ansible)
- [Componentes principales de Ansible](#componentes-principales-de-ansible)
- [Instalación de Ansible](#instalación-de-ansible)
  - [Requisitos del nodo de control](#requisitos-del-nodo-de-control)
  - [Pasos para la instalación](#pasos-para-la-instalación)
- [Requisitos de los nodos administrados](#requisitos-de-los-nodos-administrados)
- [Instalación en nodos administrados](#instalación-en-nodos-administrados)
- [Creación de inventarios de Ansible](#creación-de-inventarios-de-ansible)
- [Playbooks](#playbooks)
  - [Componentes importantes de un playbook](#componentes-importantes-de-un-playbook)
  - [Ejemplo básico de playbook](#ejemplo-básico-de-playbook)
- [Controladores (handlers)](#controladores-handlers)
- [Condicionales (when)](#condicionales-when)
- [Bucles (loops)](#bucles-loops)
- [Registros (register)](#registros-register)
  - [Ejemplo completo](#ejemplo-completo)
- [Roles de Ansible](#roles-de-ansible)
  - [Estructura de un rol](#estructura-de-un-rol)
  - [Uso de roles en playbooks](#uso-de-roles-en-playbooks)
  - [Descargar roles de Ansible Galaxy](#descargar-roles-de-ansible-galaxy)

---

# Introducción

Ansible ofrece automatización de código abierto que reduce la complejidad y se ejecuta en cualquier lugar. Usar Ansible permite automatizar prácticamente cualquier tarea.

- Ansible utiliza scripts sencillos y legibles, llamados *playbooks*, para automatizar tus tareas. 

- En tu playbook, declaras el estado deseado de un sistema local o remoto. 

- Ansible garantiza que el sistema permanezca en ese estado.

## Casos de uso comunes de Ansible

| Caso de uso | Descripción | Ejemplo concreto |
|---|---|---|
| **Eliminar la repetición** | Simplificar los flujos de trabajo automatizando tareas repetitivas | Crear las mismas cuentas de usuario en 50 servidores con un solo playbook |
| **Administrar configuración** | Mantener la configuración del sistema de forma consistente | Distribuir el mismo `sshd_config` a todos los servidores para desactivar el acceso SSH de `root` |
| **Implementar software** | Desplegar continuamente software complejo de manera automatizada | Instalar Nginx, copiar el código de una aplicación web y arrancar sus servicios |
| **Actualizaciones continuas** | Realizar actualizaciones sin tiempo de inactividad | Actualizar un clúster web de dos en dos servidores (`serial: 2`), sacándolos antes del balanceador |


## Principios de diseño de Ansible

Como tecnología de automatización, Ansible está diseñado en torno a los siguientes principios:

- **Arquitectura sin agentes:** bajos costos de mantenimiento al evitar la instalación de software adicional en la infraestructura de TI.
- **Sencillez:** los playbooks de automatización utilizan una sintaxis YAML sencilla para código que se lee como documentación. Ansible también es descentralizado, ya que utiliza SSH con las credenciales del sistema operativo existentes para acceder a máquinas remotas.
- **Escalabilidad y flexibilidad:** escale fácil y rápidamente los sistemas que automatiza a través de un diseño modular que admite una amplia gama de sistemas operativos, plataformas en la nube y dispositivos de red.
- **Idempotencia y previsibilidad:** cuando el sistema está en el estado que describe su libro de estrategias, Ansible no cambia nada, incluso si el libro de estrategias se ejecuta varias veces.

## Componentes principales de Ansible

```mermaid
flowchart TD
    subgraph control["Control node"]
        A["Ansible + Inventory"]
    end
    subgraph managed["Managed nodes"]
        N1["Managed node 1"]
        N2["Managed node 2"]
        N3["Managed node 3"]
    end
    A --> N1
    A --> N2
    A --> N3
```

Como se muestra en la figura anterior, la mayoría de los entornos Ansible tienen tres componentes principales:

1. **Nodo de control:** un sistema con Ansible instalado. Se ejecutan comandos de Ansible como `ansible` o `ansible-inventory` en un nodo de control.
2. **Inventario:** una lista de nodos administrados organizados lógicamente. Se crea un inventario en el nodo de control para describir las implementaciones de host en Ansible.
3. **Nodo administrado:** un sistema remoto, o host, que Ansible controla.

## Instalación de Ansible

Desde el nodo de control, Ansible puede administrar un conjunto completo de máquinas de forma remota mediante varios plugin de conexión: 

| Conexión | Para qué sirve | Valor de `ansible_connection` |
|---|---|---|
| **SSH** | Linux, UNIX y macOS. Es la conexión predeterminada | `ssh` |
| **WinRM** | Windows, mediante PowerShell remoto | `winrm` |
| **PSRP** | Windows, con el protocolo de PowerShell remoto (alternativa a WinRM) | `psrp` |
| **Local** | El propio nodo de control, sin conexión de red | `local` |
| **Docker** | Contenedores, sin instalarles un servidor SSH | `community.docker.docker` |
| **Kubernetes** | Pods, a través de `kubectl` | `kubernetes.core.kubectl` |
| **AWS SSM** | Instancias EC2 sin abrir el puerto 22 | `amazon.aws.aws_ssm` |
| **CLI de red** | Routers y switches (usa SSH por debajo) | `ansible.netcommon.network_cli` |
| **NETCONF** | Equipos de red con configuración en XML | `ansible.netcommon.netconf` |
| **API HTTP** | Dispositivos que se gestionan con una API REST | `ansible.netcommon.httpapi` |
| **Proxmox API** | Crear, clonar, arrancar o borrar VMs y contenedores (módulos `community.proxmox`) | `local` |
| **Proxmox LXC** | Ejecutar tareas en contenedores mediante `pct`, a través del SSH del host | `community.proxmox.proxmox_pct_remote` |
| **Proxmox QEMU** | Ejecutar tareas en VMs mediante el agente QEMU | `community.proxmox.proxmox_qemu_api` |

### Requisitos del nodo de control

**Sistemas compatibles.** Puede usar prácticamente cualquier máquina tipo UNIX con Python instalado:

- Red Hat
- Debian
- Ubuntu
- macOS
- Windows con una distribución del Subsistema de Windows para Linux (WSL)

**Requisitos de Python.** Tener instalado Python 2 (versión 2.7) o Python 3 (versiones 3.5 y posteriores).

### Pasos para la instalación

**1. Instalación de Python**

```bash
sudo apt-get update
sudo apt-get install -y python-minimal
```

**2. Instalación de Ansible**

```bash
sudo apt-get update
sudo apt-get install software-properties-common
sudo apt-add-repository --yes --update ppa:ansible/ansible
sudo apt-get install ansible
```

**3. Comprobación de la instalación**

```bash
python --version
ansible --version
```

## Requisitos de los nodos administrados

1. **No requiere la instalación de Ansible.** Los nodos administrados no necesitan tener Ansible instalado, simplificando la configuración.
2. **Tener instalado Python 2 (versión 2.7) o Python 3 (versiones 3.5 y posteriores).** El intérprete de Python debe estar localizado en `/usr/bin/python`.
3. **Una cuenta de usuario que pueda conectarse al nodo mediante SSH.** Esta cuenta permite la comunicación segura entre el nodo de control y los nodos administrados.

## Instalación en nodos administrados

Los pasos para preparar un nodo administrado son sencillos.

**Instalación de Python**

```bash
sudo apt-get update
sudo apt-get install -y python-minimal
```

## Creación de inventarios de Ansible

Un **inventario** es la lista de nodos que Ansible administra, organizados en grupos.

### Estructura básica

- `all`: grupo que contiene todos los hosts.
- `children`: subgrupos de un grupo.
- `hosts`: equipos de un grupo.
- `vars`: variables comunes a un grupo que podremos reutilizar en los playbooks

#TODO
### Ejemplo

```yaml
# inventory.yml
all:
  children:
    web:
      hosts:
        web01:
          ansible_host: 192.168.1.11
        web02:
          ansible_host: 192.168.1.12
      vars:
        ansible_user: admin
        http_port: 80
    db:
      hosts:
        db01:
          ansible_host: 192.168.1.21
          ansible_user: dbadmin
```

### Comandos útiles

```bash
# Ver la estructura de grupos
ansible-inventory -i inventory.yml --graph

# Ver hosts y variables
ansible-inventory -i inventory.yml --list

# Probar la conexión
ansible all -i inventory.yml -m ping

# Ejecutar un playbook solo en un grupo
ansible-playbook -i inventory.yml site.yml --limit web
```

### Buenas prácticas

- Indenta con espacios, nunca con tabuladores.
- Usa nombres de grupo descriptivos, sin guiones ni espacios.
- Cuando haya muchas variables, muévelas a `group_vars/` y `host_vars/`.
- No subas contraseñas en claro: cífralas con `ansible-vault`.

## Playbooks

- Cada playbook consta de uno o más *plays*.
- Un *play* es un conjunto de tareas que se ejecutan en un grupo específico de hosts definidos en el inventario.

### Componentes importantes de un playbook

**`hosts`**

- Define en qué nodos administrados se ejecutarán las tareas.
- Puede ser un grupo de hosts, un solo host o `all` para todos los hosts del inventario.

**`tasks`**

- Una lista de acciones a realizar.
- Cada tarea llama a un módulo de Ansible (como `apt`, `yum`, `service`, `copy`, `shell`) y pasa argumentos para ejecutar acciones específicas en los nodos remotos.
- Documentación: [All modules — Ansible Documentation](https://docs.ansible.com/ansible/latest/modules/list_of_all_modules.html)

**`become` (true/false)**

- Equivalente a `sudo` o `su`.
- Permite que las tareas se ejecuten con un usuario diferente (generalmente `root`) en el nodo administrado.

**`vars`**

- El bloque `vars` define variables para reutilización.

### Ejemplo básico de playbook

Un ejemplo sencillo de un playbook (`install_nginx.yml`) que instala el servidor web Nginx y asegura que esté iniciado en un grupo de servidores web:

```yaml
---
- name: Instalar y configurar Nginx
  hosts: webservers
  become: yes
  tasks:
    - name: Actualizar caché de apt e instalar Nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: yes

    - name: Iniciar y habilitar Nginx
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

**Comando de ejecución**

```bash
ansible-playbook -i hosts.yml install_nginx.yml
```

`-i`: indica el fichero de inventario.

## Controladores (handlers)

Los handlers son tareas especiales que **solo se ejecutan si han sido "notificadas"** por otra tarea que haya realizado un cambio real (`changed`).

- **Uso típico:** reiniciar un servicio (Nginx, MySQL) solo si su archivo de configuración fue modificado.
- **Directiva:** se activan usando la palabra clave `notify`.

## Condicionales (when)

Permiten que una tarea se ejecute solo si se cumple una condición específica. Esto es vital para manejar diferentes sistemas operativos o estados.

**Ejemplo:** instalar un paquete solo si la variable `is_production` es verdadera o si el sistema es de la familia "Debian".

```yaml
- name: Instalar herramienta solo en Producción
  ansible.builtin.apt:
    name: vim
  when: inventory_hostname in groups['prod']
```

## Bucles (loops)

Sirven para repetir una misma tarea sobre una lista de elementos, evitando repetir código innecesariamente.

- **Directiva:** se usa `loop`. Antes se usaba `with_items`, pero `loop` es el estándar actual.
- **Uso típico:** crear múltiples usuarios o instalar una lista de paquetes de una sola vez.

## Registros (register)

El registro permite **capturar la salida** de una tarea para usarla más adelante en el mismo playbook.

- Cuando ejecutas una tarea, Ansible genera un objeto JSON con el resultado (si falló, si cambió algo, qué devolvió el comando).
- Al "registrar" esa salida en una variable, puedes usarla en un condicional `when` de la siguiente tarea.

### Ejemplo completo

```yaml
- name: Configuración avanzada de servidores
  hosts: web_servers
  become: yes

  tasks:
    - name: Instalar varios paquetes (BUCLE)
      ansible.builtin.apt:
        name: "{{ item }}"
        state: present
      loop:
        - curl
        - git
        - ufw

    - name: Verificar si existe un archivo de seguridad (REGISTRO)
      ansible.builtin.stat:
        path: /etc/security_token
      register: token_file

    - name: Configurar firewall solo si el token existe (CONDICIONAL)
      ansible.builtin.command: ufw allow 80/tcp
      when: token_file.stat.exists == true
      notify: Reiniciar Firewall  # (CONTROLADOR)

  handlers:
    - name: Reiniciar Firewall
      ansible.builtin.service:
        name: ufw
        state: restarted
```

## Roles de Ansible

- Los roles de Ansible son la forma más efectiva de organizar y estructurar los playbooks.
- Un rol es un conjunto de tareas, controladores (handlers), variables, plantillas y archivos que se agrupan para automatizar una función específica.

### Estructura de un rol

| Directorio | Contenido |
|---|---|
| `tasks/` | El conjunto principal de tareas que ejecuta el rol. Se suelen dividir en archivos como `main.yml`, `install.yml`, `configure.yml`, etc. |
| `handlers/` | Los controladores que solo se ejecutan cuando son "notificados". |
| `vars/` | Variables específicas para el rol. Pueden estar en `main.yml` o en archivos específicos del sistema operativo, como `Debian.yml` o `RedHat.yml`. |
| `templates/` | Archivos de plantilla Jinja2 que se procesan y personalizan antes de ser copiados a los nodos administrados. |
| `files/` | Archivos estáticos que se copian directamente a los nodos administrados sin ninguna modificación, por ejemplo, scripts o claves SSH. |
| `meta/` | Metadatos sobre el rol, como su descripción, autor, licencias y dependencias de otros roles de Ansible. |

### Uso de roles en playbooks

Para utilizar un rol, simplemente se referencia en un playbook. Ansible buscará automáticamente la estructura de directorios del rol y ejecutará sus tareas y controladores según sea necesario.

```yaml
---
- name: Despliegue de servidor web
  hosts: webservers
  become: yes
  roles:
    - webserver_nginx
    - common_security
```

En este ejemplo, el playbook aplica dos roles: `webserver_nginx` para configurar el servidor web Nginx y `common_security` para aplicar configuraciones de seguridad comunes a los servidores del grupo `webservers`.

### Descargar roles de Ansible Galaxy

▶️ [14 - Curso Ansible desde CERO - Ansible Galaxy (YouTube)](https://www.youtube.com/watch?v=r5cRpxJjG9E)
