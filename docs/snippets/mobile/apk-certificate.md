# 获取 APK 签名公钥（模数）

无需安装任何工具，利用 APK 本质是 ZIP 压缩包的特性，直接从签名证书中提取公钥模数（Modulus）。

## 1. 将 `.apk` 的文件后缀改为 `.zip`

## 2. 打开压缩包，找到 `META-INF` 文件夹并打开

<img src="/images/mobile/apk-cert-1.png" width="229">

<img src="/images/mobile/apk-cert-2.png" width="265">

## 3. 找到 `CERT.RSA` 文件，将此文件的后缀改为 `.p7b`

<img src="/images/mobile/apk-cert-3.png" width="117">

## 4. 双击打开证书文件，查看公钥模数

<img src="/images/mobile/apk-cert-4.png" width="627">

<img src="/images/mobile/apk-cert-5.png" width="624">

<img src="/images/mobile/apk-cert-6.png" width="470">

::: tip 提示
`CERT.RSA` 是 PKCS#7 格式的签名块文件，改为 `.p7b` 后 Windows 可直接用系统证书查看器打开，证书的颁发者、有效期、指纹（SHA1 / SHA256）等信息也可在「详细信息」选项卡中查看。
:::
