# 研发任务

[实现计划](plan.json) · [业务调用说明](interactions.md) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json) · [执行说明](../../acceptance/README.md)

## 第 1 批

### 前端对接

<a id="implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115"></a>

#### [Implement client interactions for 签署商品订单，双方权责自此成立](slices/cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97.json)

- **调用入口** `POST /orders`
- **业务场景** [`whole-shipment#sign`](interactions.md#cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97--interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29--c87de4c35127065769f88945cea1a045ae2c7fafa10146d28ceb7bed18c9850d) · [`read.context-order-52b090567f13` / `whole-shipment#sign`](interactions.md#cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97--interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29--3871b1e2fb0813b677cbb7e508b4a552b2780c8c21960cad9f66bf59f577a55c)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e"></a>

#### [Implement 签署商品订单，双方权责自此成立](slices/cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97.json)

- **调用入口** `POST /orders`
- **业务场景** [签署商品订单，双方权责自此成立](interactions.md#cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97)
- **关联验收** [239 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-a8c6c8386c50d0d2a326412ee34882efdf5bdc8d91208fba87a450aa7edbb0cf"></a>

#### [Verify 签署商品订单，双方权责自此成立](slices/cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97.json)

- **先完成** [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `POST /orders`
- **业务场景** [签署商品订单，双方权责自此成立](interactions.md#cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97)
- **完成判据** [239 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 2 批

### 前端对接

<a id="implementation-task-6281c55d2be719e3bd930eb03830afe753476b5442946314ac2c9e3bb49550ae"></a>

#### [Implement client interactions for 商品订单列表](slices/cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209.json)

- **先完成** [Implement client interactions for 签署商品订单，双方权责自此成立](#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115)
- **调用入口** `GET /orders`
- **业务场景** [`read.context-order-52b090567f13#get-1`](interactions.md#cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c--f2ae662f4650e8050551523e993a5b904d0db2c8ce202304e9da5af635ac186f) · [`read.context-order-52b090567f13#get-2`](interactions.md#cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417--9796413f7d4e3b24cb92246ca9177b7e9f5ec1ef4a921c259f7411fb539cd71f)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768"></a>

#### [Implement 商品订单列表](slices/cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209.json)

- **先完成** [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `GET /orders`
- **业务场景** [商品订单列表](interactions.md#cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209)
- **关联验收** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-4376d930470a8dceff60cf22ec85b14f2c344893e98b827a609761dbd79ed867"></a>

#### [Verify 商品订单列表](slices/cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209.json)

- **先完成** [Implement 商品订单列表](#implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768)
- **调用入口** `GET /orders`
- **业务场景** [商品订单列表](interactions.md#cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209)
- **完成判据** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 3 批

### 前端对接

<a id="implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3"></a>

#### [Implement client interactions for 发起整单发货申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7.json)

- **先完成** [Implement client interactions for 签署商品订单，双方权责自此成立](#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115)
- **调用入口** `POST /orders/{contractId}/shipment`
- **业务场景** [`whole-shipment#request`](interactions.md#cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7--interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f--ea49d31f3d7499ea04ecc4440510bb6bd9f2489479364446cdde3e225a1fe72d) · [`read.context-order-52b090567f13` / `whole-shipment#request`](interactions.md#cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7--interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f--c36c3d48019b8b7578d9495347ee56dfbf2483fda5592ee4be0f9fd330d7757f)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830"></a>

#### [Implement 发起整单发货申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7.json)

- **先完成** [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `POST /orders/{contractId}/shipment`
- **业务场景** [发起整单发货申请，开启一个有截止时间的履约窗口](interactions.md#cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7)
- **关联验收** [164 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-366a6fb40daf4bb356a11535b092d8dc43068e65b4686d40c0e24529cbc5eab9"></a>

#### [Verify 发起整单发货申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7.json)

- **先完成** [Implement 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830)
- **调用入口** `POST /orders/{contractId}/shipment`
- **业务场景** [发起整单发货申请，开启一个有截止时间的履约窗口](interactions.md#cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7)
- **完成判据** [164 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 4 批

### 前端对接

<a id="implementation-task-9d84c3b106bb93be8d213fe0225167c0dcba3c4d649599dd83f6742860df7782"></a>

#### [Implement client interactions for 登记整单发货回执](slices/cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5.json)

- **先完成** [Implement client interactions for 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3)
- **调用入口** `POST /orders/{contractId}/shipment/confirmation`
- **业务场景** [`whole-shipment#shipped`](interactions.md#cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5--interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820--45a7939f18ec1e21ad06e9b71f27cc00a7bfe81911de75e9f09e364c024d9447) · [`read.context-order-52b090567f13` / `whole-shipment#shipped`](interactions.md#cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5--interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820--10fd5674b9b0ebb34788dec513914ad36c75fe413a74cd1cacf7549e73985a57)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d"></a>

#### [Implement 登记整单发货回执](slices/cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5.json)

- **先完成** [Implement 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830)
- **调用入口** `POST /orders/{contractId}/shipment/confirmation`
- **业务场景** [登记整单发货回执](interactions.md#cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5)
- **关联验收** [108 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-fff72c5dc40843893f105e54e11767532de465c3b2d48e9a0c96dede4508afa2"></a>

#### [Verify 登记整单发货回执](slices/cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5.json)

- **先完成** [Implement 登记整单发货回执](#implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d)
- **调用入口** `POST /orders/{contractId}/shipment/confirmation`
- **业务场景** [登记整单发货回执](interactions.md#cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5)
- **完成判据** [108 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 5 批

### 前端对接

<a id="implementation-task-14d8762dffae33bb56dfe07b7fe0d46e1722faf13253a84f184d0db2416a182a"></a>

#### [Implement client interactions for 读取资源详情](slices/cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c.json)

- **先完成** [Implement client interactions for 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3)
- **调用入口** `GET /shipment-requests/{shipmentRequestId}`
- **业务场景** [`read.context-order-52b090567f13#get-11`](interactions.md#cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a--074bf6b96a1bbcc13ae6f4df3dcdde171288d6242551952b602f40e38a6c3760) · [`read.context-order-52b090567f13#get-12`](interactions.md#cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c--49f64000b003594b837e8359adb7127ab718d9fcbb0016ebae49dc4d6320741f)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74"></a>

#### [Implement 读取资源详情](slices/cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c.json)

- **先完成** [Implement 登记整单发货回执](#implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d) · [Implement 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830)
- **调用入口** `GET /shipment-requests/{shipmentRequestId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c)
- **关联验收** [116 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-2663a58dfbcd3c8dc8d21a61f3cc01b04d5348d19f29cb94437848f4352948cd"></a>

#### [Verify 读取资源详情](slices/cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c.json)

- **先完成** [Implement 读取资源详情](#implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74)
- **调用入口** `GET /shipment-requests/{shipmentRequestId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c)
- **完成判据** [116 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 6 批

### 前端对接

<a id="implementation-task-857b3dc4ef50b7462b176c9a063c2dd46dee896583193219200d36fac19bdea1"></a>

#### [Implement client interactions for 读取资源详情](slices/cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177.json)

- **先完成** [Implement client interactions for 签署商品订单，双方权责自此成立](#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115)
- **调用入口** `GET /orders/{contractId}`
- **业务场景** [`read.context-order-52b090567f13#get-9`](interactions.md#cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d--bc2a82a0e31cfc9e62361007c0bd3e9d13477e680fe6a48c7f961dfa7f61e033) · [`read.context-order-52b090567f13#get-10`](interactions.md#cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff--b61f1d621deaea876053781e5448a1737db95b3553e924617512a9f887f938ce)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3"></a>

#### [Implement 读取资源详情](slices/cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177.json)

- **先完成** [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `GET /orders/{contractId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177)
- **关联验收** [16 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-3e734ef65eb5a66b442b92c9cc09d0c6b3f5fb3db12dd6d7c4b9b75c3aff9188"></a>

#### [Verify 读取资源详情](slices/cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177.json)

- **先完成** [Implement 读取资源详情](#implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3)
- **调用入口** `GET /orders/{contractId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177)
- **完成判据** [16 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 7 批

### 前端对接

<a id="implementation-task-2f1a2421709cf31f8d8f7e5f1473b96faffc70b88914130a069f8c4eae55bcf9"></a>

#### [Implement client interactions for 读取资源详情](slices/cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1.json)

- **先完成** [Implement client interactions for 登记整单发货回执](#implementation-task-9d84c3b106bb93be8d213fe0225167c0dcba3c4d649599dd83f6742860df7782)
- **调用入口** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **业务场景** [`read.context-order-52b090567f13#get-8`](interactions.md#cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0--62d23c0e0a2e7fdfb3a7407ca0ba3fd5b521450374a310e839fda64472ef6053) · [`read.context-order-52b090567f13#get-7`](interactions.md#cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f--3852414aa64d751528db0cf7a575913a5ab554d906e139a5b71bdfab731859b6)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea"></a>

#### [Implement 读取资源详情](slices/cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1.json)

- **先完成** [Implement 登记整单发货回执](#implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d)
- **调用入口** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1)
- **关联验收** [20 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-6de83be4128e4609a448462c144a6544a866745a7d59a94127aeee480ce9b926"></a>

#### [Verify 读取资源详情](slices/cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1.json)

- **先完成** [Implement 读取资源详情](#implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea)
- **调用入口** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1)
- **完成判据** [20 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 8 批

### 前端对接

<a id="implementation-task-d9a024612b8aba42ee1f378e4382f1df49cc0679df03de27bf377f73082484a4"></a>

#### [Implement client interactions for 读取资源详情](slices/cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64.json)

- **先完成** [Implement client interactions for 登记整单发货回执](#implementation-task-9d84c3b106bb93be8d213fe0225167c0dcba3c4d649599dd83f6742860df7782) · [Implement client interactions for 签署商品订单，双方权责自此成立](#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115)
- **调用入口** `GET /orders/{contractId}/shipment/confirmation`
- **业务场景** [`read.context-order-52b090567f13#get-5`](interactions.md#cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90--fd9dedc14340f066db8ca7247cb78ca33d24928784afcd780e6afdd402ab94ce) · [`read.context-order-52b090567f13#get-6`](interactions.md#cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d--61d0ace75aa545d47a7587f64c7dbcf971d61a1a90b676cf725c69ff3b7e72ae)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5"></a>

#### [Implement 读取资源详情](slices/cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64.json)

- **先完成** [Implement 登记整单发货回执](#implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d) · [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `GET /orders/{contractId}/shipment/confirmation`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64)
- **关联验收** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-afec11846d171a6ecf20786e334ef245652b0dd853a65c8d97460c28d51a3803"></a>

#### [Verify 读取资源详情](slices/cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64.json)

- **先完成** [Implement 读取资源详情](#implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5)
- **调用入口** `GET /orders/{contractId}/shipment/confirmation`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64)
- **完成判据** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 第 9 批

### 前端对接

<a id="implementation-task-324b9f6fd5c79eaff8957a790f54b17d0576ca6719f962696028ee422f970952"></a>

#### [Implement client interactions for 读取资源详情](slices/cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78.json)

- **先完成** [Implement client interactions for 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3) · [Implement client interactions for 签署商品订单，双方权责自此成立](#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115)
- **调用入口** `GET /orders/{contractId}/shipment`
- **业务场景** [`read.context-order-52b090567f13#get-4`](interactions.md#cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a--dc8cdd4efde1bb6d998ad5f7523f8a193b5d635bcd11a8953531a77d58d4be14) · [`read.context-order-52b090567f13#get-3`](interactions.md#cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73--73faf1d964cc65d3e4bf185c281e292bb8f5af2d05b6f75bd43b565f6acc37e6)
- **完成判据** 按场景中的角色、前置和字段责任发起调用，处理可读取的结果与拒绝响应。

### 服务端

<a id="implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba"></a>

#### [Implement 读取资源详情](slices/cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78.json)

- **先完成** [Implement 发起整单发货申请，开启一个有截止时间的履约窗口](#implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830) · [Implement 签署商品订单，双方权责自此成立](#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e)
- **调用入口** `GET /orders/{contractId}/shipment`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78)
- **关联验收** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)
- **完成判据** 按能力卡实现上述操作的请求、响应与拒绝条件。

### HTTP 验收

<a id="implementation-task-d552e542bc1fbe7233a84cb1093cd0e1b8d672a1c7cdebad975e1d254d0668de"></a>

#### [Verify 读取资源详情](slices/cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78.json)

- **先完成** [Implement 读取资源详情](#implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba)
- **调用入口** `GET /orders/{contractId}/shipment`
- **业务场景** [读取资源详情](interactions.md#cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78)
- **完成判据** [12 项 HTTP 断言](../../acceptance/evidence-acceptance.json)全部通过。

## 计划缺口

- Service discovery has no separate domain implementation.
