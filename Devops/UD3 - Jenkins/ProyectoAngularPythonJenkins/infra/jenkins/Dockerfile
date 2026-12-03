FROM jenkins/jenkins:lts-jdk21
USER root

RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      python3 python3-venv python3-pip rsync openssh-client curl ca-certificates gnupg chromium \
 && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

# Chrome para los tests de Angular (Karma)
ENV CHROME_BIN=/usr/bin/chromium

USER jenkins
RUN jenkins-plugin-cli --plugins workflow-aggregator git github ssh-agent junit pipeline-stage-view credentials-binding
