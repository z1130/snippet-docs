# Linux

### 命令
#### ls
```bash
# 列出目录下的内容
# -a选项，表示：all的意思，即列出全部文件（包含隐藏的文件夹/文件）
# -l选项，表示：以列表（竖向排列）的形式展示内容，并展示更多信息
# -h选项（必须搭配-l一起使用），表示以易于阅读的形式，列出文件大小，如K、M、G。
ls [-a -l -h] [linux路径]
```

#### cd
```bash
# 写路径参数，切换指定路径
# 不写路径参数，切换到用户HOME目录
cd [linux路径]
```

#### 特殊路径符
```bash
# ~ 表示HOME目录
cd ~
```

#### mkdir
```bash
# 创建目录
# -p选项，表示自动创建不存在的父目录，适用于创建连续多层级的目录
mkdir [-p] linux路径
```

#### 文件操作
```bash
# 创建文件
touch linux路径
# 查看文件内容
cat linux路径
# 可翻页查看文件内容，按空格翻页，按q退出查看
more linux路径
```

#### cp
```bash
# 复制文件夹/文件
# -r选项，用于复制文件夹使用，表示递归
# 参数1，linux路径，表示被复制的文件夹或文件
# 参数2，linux路径，表示要复制去的地方
cp [-r] 参数1 参数2
```

#### mv
```bash
# 移动文件夹/文件
# 参数1，linux路径，表示被移动的文件夹或文件
# 参数2，linux路径，表示要移动去的地方，如果目标不存在，则进行改名，确保目标存在
mv 参数1 参数2
```

#### rm
```bash
# 删除文件夹、文件
# -r选项，用于删除文件夹
# -f选项，表示强制删除（不会弹出提示确认信息）
# 参数1、参数2、......、参数N 表示要删除的文件夹或文件路径，按照空格隔开
# 支持通配符 *（test*：以test开头 *test：以test结尾 *test*：包含test）
rm [-r -f] 参数1 参数2 ...... 参数N
```

#### which
```bash
# 查找命令的程序文件
which 要查找的命令
```

#### find
```bash
# 按文件名查找文件
# 支持通配符 *（test*：以test开头 *test：以test结尾 *test*：包含test）
find 起始路径 -name "被查找文件名"

# 按文件大小查找文件
# +、-表示大于和小于
# n表示大小数字
# kMG表示大小单位，k(小写字母)表示kb，M表示MB，G表示GB
find 起始路径 -size +|-n[kMG]
```

#### grep
```bash
# 从文件中通过关键字过滤文件行
# -n选项，表示在结果中显示匹配的行的行号
# 参数，关键字，表示过滤的关键字，带有空格或其它特殊符号，建议使用""将关键字包围起来
# 参数，文件路径，表示要过滤内容的文件路径，可作为内容输入端口
grep [-n] 关键字 文件路径
```

#### wc
```bash
# 统计文件的行数、单词数量等
# -c选项，统计bytes数量
# -m选项，统计字符数量
# -l选项，统计行数
# -w选项，统计单词数量
# 参数，文件路径，被统计的文件，可作为内容输入端口
wc [-c -m -l -w] 文件路径
```

#### echo
```bash
# 在命令行内输出指定内容
echo 输出的内容
```

#### 重定向符
```bash
# > ，将左侧命令的结果，覆盖写入到符号右侧指定的文件中
# >> ，将左侧命令的结果，追加写入到符号右侧指定的文件中
echo "Hello Linux" > test.txt
echo "Hello Linux" >> test.txt
```

#### tail
```bash
# 查看文件尾部内容，跟踪文件的最新更改
# -f选项，表示持续跟踪
# -num选项，表示查看尾部多少行，不填默认10行
# 参数，路径，表示被跟踪的文件路径
tail [-f -num] linux路径
```

#### vim 编辑器
```bash
vim 文件路径 # 打开或创建文件并进入命令模式

/ # 进入搜索模式
n # 向下继续搜索
N # 向上继续搜索

dd # 删除整行
yy # 复制整行
p # 粘贴复制的内容
u # 撤销修改
ctrl+r # 反向撤销修改

:q # 仅退出（未修改时）
:q! # 强制退出，不保存修改
:w # 仅保存
:wq # 保存并退出
```

### 用户和权限
#### su 和 exit
```bash
# 切换用户
# - 表示是否在切换用户后加载环境变量
# 用户名参数，表示要切换的用户，省略表示切换到root
# 切换用户后，可以通过exit命令退回上一个用户，也可以使用快捷键：ctrl+d
su [-] [用户名]
```

#### sudo
```bash
# 临时授权以root身份执行
sudo 其他命令

# 切换到root用户，执行以下命令，会自动通过vim编辑器打开：/etc/sudoers
visudo
# 再文件的最后添加，其中 NOPASSWD: ALL表示使用sudo命令，无需输入密码
用户名 ALL=(ALL)     NOPASSWD: ALL
```

#### 用户组
```bash
# 创建用户组
groupadd 用户组名

# 删除用户组
groupdel 用户组名
```

#### 用户
```bash
# 创建用户
# -g选项，指定用户的组，不指定-g，会创建同名组并自动加入，指定-g需要组已经存在，如已存在同名组，必须使用-g
# -d选项，指定用户HOME路径，不指定HOME目录默认在：/home/用户名
useradd [-g -d] 用户名

# 删除用户
# -r选项，删除用户的HOME目录；不使用-r，删除用户时，HOME目录保留
userdel [-r] 用户名

# 查看用户所属组
# 用户名参数，被查看的用户。如不提供则查看自身
id [用户名]

# 修改用户所属组，将指定用户加入指定用户组
usermod -aG 用户组 用户名

# 查看当前系统中有哪些用户
getent passwd

# 查看当前系统中有哪些用户组
getent group
```

#### 权限控制
`drwxr-xr-x`：分为10个槽位：`d | rwx | r-x | r-x`

```latex
d  rwx  r-x  r-x
│  ─┬─  ─┬─  ─┬─
│   │    │    └── 其他用户权限
│   │    └─────── 所属用户组权限
│   └──────────── 所属用户权限
└──────────────── 文件类型（-表示文件，d表示文件夹，l表示软链接）
```

> ps：r表示读，w表示写，x表示执行，-表示无权限
>

> 权限3位数字序号：第一位表示用户权限，第二位表示用户组权限，第三位表示其他用户权限
>
> 数字的细节如下：r 记为 4，w 记为 2，x 记为 1
>
> + 0：无任何权限，即 ---
> + 1：仅有x权限，即 --x
> + 2：仅有w权限，即 -w-
> + 3：有w和x权限，即 -wx
> + 4：仅有r权限，即 r--
> + 5：有r和x权限，即 r-x
> + 6：有r和w权限，即 rw-
> + 7：有全部权限，即 rwx
>

#### chmod
```bash
# 修改文件夹、文件的权限信息
# -R选项，对文件夹内的全部内容应用同样的操作
chmod [-R] 权限 文件夹或文件

# u表示user所属用户权限，g表示group组权限，o表示other其他用户权限
# 例：将文件权限修改为：rwxr-x--x
chmod u=rwx,g=rx,o=x hello.txt
# 同理：可以使用权限数字序号表示
chmod 751 hello.txt
# 例：将文件夹test以及文件夹内部全部内容权限修改为：rwxr-x--x
chmod -R u=rwx,g=rx,o=x test
```

#### chown
```bash
# 修改文件夹、文件的所属用户和用户组
# -R选项，对文件夹内的全部内容应用同样的操作
# 用户选项，修改所属用户
# 用户组选项，修改所属用户组
# :用于分隔用户和用户组
chown [-R] [用户][:][用户组] 文件夹或文件
```

### 实操
#### 快捷键
+ ctrl + a，跳到命令开头
+ ctrl + e，跳到命令结尾
+ ctrl + 键盘左/右键，向左/右跳一个单词

#### 包管理器
```bash
# Centos使用yum管理器，安装包格式是 .rpm
# Ubuntu使用apt管理器，安装包格式是 .deb

# RPM 包软件管理器，用于自动化安装配置Linux软件，并可以自动解决依赖问题
# -y选项，自动确认，无需手动确认安装或卸载过程
yum|apt [-y] [install | remove | search] 软件名称
```

#### systemctl
```bash
# 控制服务的启动、关闭、查看状态、开启开机自启、关闭开机自启
systemctl start|stop|status|enable|disable 服务名
```

#### 软链接
```bash
# -s选项，创建软链接
# 参数1：被链接的文件夹或文件
# 参数2：要链接去的目的地
ln -s 参数1 参数2
```

#### 日期和时区
```bash
# -d 按照给定的字符串显示日期，一般用于日期计算。
date [-d] [+格式化字符串]

# 例：
date -d "+1 day" +%Y%m%d
date -d "-1 day" +%Y%m%d
date -d "+1 month" +%Y%m%d
date -d "-1 month" +%Y%m%d
date -d "+1 year" +%Y%m%d
date -d "-1 year" +%Y%m%d
```

-d支持的时间标记为：

+ `year` 年
+ `month` 月
+ `day` 天
+ `hour` 小时
+ `minute`分钟
+ `second` 秒

格式化字符串：通过特定的字符串标记，来控制显示的日期格式

+ `%Y` 年
+ `%y` 年份后两位数字（00...99）
+ `%m` 月份（01...12）
+ `%d` 日（01...31）
+ `%H` 小时（00...23）
+ `%M` 分钟（00...59）
+ `%S` 秒（00...60）
+ `%s` 自 1970-01-01 00:00:00 UTC 到现在的秒数

#### 修改时区
```bash
rm -f /etc/localtime
ln -s /usr/share/zoneinfo/Asia/Shanghai  /etc/localtime
```

#### 自动校准系统时间
```bash
yum -y install ntp
systemctl start ntpd
systemctl enable ntpd

# 手动校准
ntpdate -u ntp.aliyun.com
```

#### 修改主机名
```bash
# 查看主机名
hostname

# 修改主机名
hostnamectl set-hostname 主机名
```

#### 固定IP地址
可以修改文件夹`/etc/sysconfig/network-scripts/`下的`ifcfg-网卡名`配置文件

#### 网络请求和下载
```bash
# 检查指定的网络服务器是否是可联通状态
# -c选项，检查的次数，不使用-c选项，将无限次数持续检查
ping [-c num] ip或主机名

# 下载网络文件
# -b选项，后台下载，会将日志写入到当前工作目录的 wget-log 文件
wget [-b] url

# 发送http网络请求
# -O选项，用于下载文件，当url是下载链接时，可以使用此选项保存文件
curl [-O] url
```

#### 端口
```bash
# 安装nmap：yum -y install nmap
# 查看端口的占用情况
nmap 被查看的IP地址

# 安装netstat：yum -y install net-tools
# 查看指定端口的占用情况
netstat -anp | grep 端口号
```

#### 进程管理
```bash
# 查看进程信息
# -e选项，显示出全部的进程
# -f选项，以完全格式化的形式展示信息（展示全部信息）
# 一般来说，固定用法：ps -ef 列出全部进程的全部信息
ps [-e -f]

# 关闭进程
# -9选项，表示强制关闭进程
kill [-9] 进程ID
```

#### 上传下载
```bash
# 安装lrzsz：yum -y install lrzsz
# 上传
rz
# 下载
sz 要下载的文件
```

#### 压缩解压
```bash
# -c选项，创建压缩文件，用于压缩模式
# -v选项，显示压缩、解压过程，用于查看进度
# -x选项，解压模式
# -f选项，要创建的文件，或要解压的文件，-f选项必须在所有选项中位置处于最后一个
# -z选项，gzip模式，不使用-z就是普通的tarball格式
# -C选项，选择解压的目的地，用于解压模式
tar [-c -v -x -f -z -C] 参数1 参数2 ... 参数N

# 压缩示例
tar -cvf test.tar 1.txt 2.txt 3.txt # 将1.txt 2.txt 3.txt压缩到test.tar文件内
tar -zcvf test.tar.gz 1.txt 2.txt 3.txt # 使用gzip模式将1.txt 2.txt 3.txt压缩到test.tar.gz文件内
# 解压示例
tar -xvf test.tar # 解压test.tar，将文件解压至当前目录
tar -xvf test.tar -C /home/test # 解压test.tar，将文件解压至指定目录（/home/test）
tar -zxvf test.tar.gz -C /home/test # 以Gzip模式解压test.tar.gz，将文件解压至指定目录（/home/test）
```

```bash
# -r选项，被压缩的包含文件夹的时候，需要使用-r选项，和rm、cp等命令的-r效果一致
zip [-r] 参数1 参数2 ... 参数N

# -d选项，指定要解压去的位置，同tar的-C选项
unzip [-d] 参数

# 压缩示例
zip test.zip a.txt b.txt c.txt # 将a.txt b.txt c.txt压缩到test.zip文件内
zip -r test.zip test zhy a.txt # 将test、zhy两个文件夹和a.txt文件，压缩到test.zip文件内
# 解压示例
unzip test.zip # 将test.zip解压到当前目录
unzip test.zip -d /home/test # 将test.zip解压至指定目录（/home/test）
```
