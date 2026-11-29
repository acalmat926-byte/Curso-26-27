# R12/R16: todo el entorno
vagrant up                     
# R16
vagrant destroy -f && vagrant up   

# R4 dentro de la VM
vagrant ssh web -c "free -m; nproc; hostname"
# R4 desde el host
VBoxManage showvminfo act4-db | grep -E "Memory size|Number of CPUs|Execution Cap"

# R13: una sola máquina
vagrant halt db && vagrant up db && vagrant provision web

# R10: debe fallar desde db y funcionar desde web
vagrant ssh web -c "mysql -h 192.168.56.11 -uapp -papp1234 tienda -e 'SHOW TABLES;'"

# R23-R25: snapshots (convención: estable-AAAAMMDD, máximo 2)
vagrant snapshot save web estable-20261129
vagrant snapshot save db  estable-20261129
vagrant snapshot list
vagrant snapshot delete web <nombre_antiguo>    # limpieza

# R24: desastre y recuperación
vagrant ssh db -c "sudo systemctl stop mariadb && sudo rm -rf /var/lib/mysql/tienda"
vagrant snapshot restore db estable-20261129