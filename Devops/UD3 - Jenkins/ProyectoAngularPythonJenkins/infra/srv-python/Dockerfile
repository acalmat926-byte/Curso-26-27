FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
      openssh-server sudo rsync supervisor curl ca-certificates \
      python3 python3-venv python3-pip \
 && rm -rf /var/lib/apt/lists/*

# Usuario de despliegue (login solo por clave SSH)
RUN useradd -m -s /bin/bash deploy \
 && usermod -p '*' deploy \
 && mkdir -p /opt/miapp-backend /run/sshd \
 && chown deploy:deploy /opt/miapp-backend

# deploy solo puede (re)iniciar el servicio de la app, sin contraseña
RUN printf '%s\n' \
  'deploy ALL=(root) NOPASSWD: /usr/bin/supervisorctl restart miapp-backend, /usr/bin/supervisorctl start miapp-backend' \
  > /etc/sudoers.d/deploy && chmod 440 /etc/sudoers.d/deploy

COPY miapp.conf /etc/supervisor/conf.d/miapp.conf
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 22 8000
ENTRYPOINT ["/entrypoint.sh"]
