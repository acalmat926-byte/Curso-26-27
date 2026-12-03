FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
      openssh-server sudo rsync supervisor curl ca-certificates nginx \
 && rm -rf /var/lib/apt/lists/*

RUN useradd -m -s /bin/bash deploy \
 && usermod -p '*' deploy \
 && mkdir -p /var/www/miapp /run/sshd \
 && chown deploy:deploy /var/www/miapp \
 && rm -f /etc/nginx/sites-enabled/default

COPY nginx.conf /etc/nginx/conf.d/miapp.conf
COPY miapp.conf /etc/supervisor/conf.d/miapp.conf
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 22 80
ENTRYPOINT ["/entrypoint.sh"]
