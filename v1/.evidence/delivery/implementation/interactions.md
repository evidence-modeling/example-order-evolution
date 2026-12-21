# 客户端交互

[研发任务](tasks.md) · [客户端验收](../../acceptance/interaction-acceptance.json) · [客户端绑定模板](../../acceptance/client-binding.example.json)

<a id="cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209"></a>

## 商品订单列表

能力卡 [`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`](slices/cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209.json)

<a id="cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c"></a>

### listContractOrder

商品订单列表

- **交互** `interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#sign`
- **关联任务** [`implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768`](tasks.md#implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768) · [`implementation-task-6281c55d2be719e3bd930eb03830afe753476b5442946314ac2c9e3bb49550ae`](tasks.md#implementation-task-6281c55d2be719e3bd930eb03830afe753476b5442946314ac2c9e3bb49550ae) · [`implementation-task-4376d930470a8dceff60cf22ec85b14f2c344893e98b827a609761dbd79ed867`](tasks.md#implementation-task-4376d930470a8dceff60cf22ec85b14f2c344893e98b827a609761dbd79ed867)
- **关联操作** `listContractOrder`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/0` · `implementation` `route.list.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders/get`
- **任务缺口** `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`、`["interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`） · `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`、`["interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417","read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`、`["interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`） · `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`、`["interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417","read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`）
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.id` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.signed_at` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.quantity` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.total_minor` · 来源 `service`

<a id="cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c--f2ae662f4650e8050551523e993a5b904d0db2c8ce202304e9da5af635ac186f"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-1`

- **故事步骤** `read.context-order-52b090567f13` · `get-1`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `listContractOrder` · `GET /orders` · `#/paths/~1orders/get`
- **场景前置** `whole-shipment#sign`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-1/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417"></a>

### listContractOrder

商品订单列表

- **交互** `interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#sign`
- **关联任务** [`implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768`](tasks.md#implementation-task-bfadf52be19a1dccf17804ba32516febd61328c90d487c95f97bd9a816a52768) · [`implementation-task-6281c55d2be719e3bd930eb03830afe753476b5442946314ac2c9e3bb49550ae`](tasks.md#implementation-task-6281c55d2be719e3bd930eb03830afe753476b5442946314ac2c9e3bb49550ae) · [`implementation-task-4376d930470a8dceff60cf22ec85b14f2c344893e98b827a609761dbd79ed867`](tasks.md#implementation-task-4376d930470a8dceff60cf22ec85b14f2c344893e98b827a609761dbd79ed867)
- **关联操作** `listContractOrder`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/1` · `implementation` `route.list.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders/get`
- **任务缺口** `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`、`["interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`） · `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`、`["interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417","read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`、`["interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`） · `missing-source` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`、`["interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417","read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`）
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.id` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.signed_at` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.quantity` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.total_minor` · 来源 `service`

<a id="cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209--interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417--9796413f7d4e3b24cb92246ca9177b7e9f5ec1ef4a921c259f7411fb539cd71f"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-2`

- **故事步骤** `read.context-order-52b090567f13` · `get-2`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `listContractOrder` · `GET /orders` · `#/paths/~1orders/get`
- **场景前置** `whole-shipment#sign`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-2/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`](slices/cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c.json)

<a id="cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a"></a>

### readRequestShipment

读取资源详情

- **交互** `interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#request`
- **关联任务** [`implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74`](tasks.md#implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74) · [`implementation-task-14d8762dffae33bb56dfe07b7fe0d46e1722faf13253a84f184d0db2416a182a`](tasks.md#implementation-task-14d8762dffae33bb56dfe07b7fe0d46e1722faf13253a84f184d0db2416a182a) · [`implementation-task-2663a58dfbcd3c8dc8d21a61f3cc01b04d5348d19f29cb94437848f4352948cd`](tasks.md#implementation-task-2663a58dfbcd3c8dc8d21a61f3cc01b04d5348d19f29cb94437848f4352948cd)
- **关联操作** `readRequestShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/10` · `implementation` `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`、`["interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`、`["interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`、`["interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`、`["interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`）
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.id` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.started_at` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.expired_at` · 来源 `service`

<a id="cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a--074bf6b96a1bbcc13ae6f4df3dcdde171288d6242551952b602f40e38a6c3760"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-11`

- **故事步骤** `read.context-order-52b090567f13` · `get-11`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **场景前置** `whole-shipment#request`
- **资源绑定** `shipmentRequestId` 来自 `whole-shipment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-11/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-11/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-11/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c"></a>

### readRequestShipment

读取资源详情

- **交互** `interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#request`
- **关联任务** [`implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74`](tasks.md#implementation-task-a37068823e2ccf99902ea0930019dfeff04606deb9f26bb65fd8cf8634a75c74) · [`implementation-task-14d8762dffae33bb56dfe07b7fe0d46e1722faf13253a84f184d0db2416a182a`](tasks.md#implementation-task-14d8762dffae33bb56dfe07b7fe0d46e1722faf13253a84f184d0db2416a182a) · [`implementation-task-2663a58dfbcd3c8dc8d21a61f3cc01b04d5348d19f29cb94437848f4352948cd`](tasks.md#implementation-task-2663a58dfbcd3c8dc8d21a61f3cc01b04d5348d19f29cb94437848f4352948cd)
- **关联操作** `readRequestShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/11` · `implementation` `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`、`["interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`、`["interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`、`["interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`、`["interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`）
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.id` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.started_at` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.expired_at` · 来源 `service`

<a id="cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c--interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c--49f64000b003594b837e8359adb7127ab718d9fcbb0016ebae49dc4d6320741f"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-12`

- **故事步骤** `read.context-order-52b090567f13` · `get-12`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **场景前置** `whole-shipment#request`
- **资源绑定** `shipmentRequestId` 来自 `whole-shipment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-12/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-12/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-12/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`](slices/cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177.json)

<a id="cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d"></a>

### readContractOrder

读取资源详情

- **交互** `interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#sign`
- **关联任务** [`implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3`](tasks.md#implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3) · [`implementation-task-857b3dc4ef50b7462b176c9a063c2dd46dee896583193219200d36fac19bdea1`](tasks.md#implementation-task-857b3dc4ef50b7462b176c9a063c2dd46dee896583193219200d36fac19bdea1) · [`implementation-task-3e734ef65eb5a66b442b92c9cc09d0c6b3f5fb3db12dd6d7c4b9b75c3aff9188`](tasks.md#implementation-task-3e734ef65eb5a66b442b92c9cc09d0c6b3f5fb3db12dd6d7c4b9b75c3aff9188)
- **关联操作** `readContractOrder`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/8` · `implementation` `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`、`["interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`） · `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`、`["interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff","read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`）
- **任务缺口** `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`、`["interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`） · `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`、`["interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff","read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`）
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.id` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.signed_at` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.quantity` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.total_minor` · 来源 `service`

<a id="cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d--bc2a82a0e31cfc9e62361007c0bd3e9d13477e680fe6a48c7f961dfa7f61e033"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-9`

- **故事步骤** `read.context-order-52b090567f13` · `get-9`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `readContractOrder` · `GET /orders/{contractId}` · `#/paths/~1orders~1%7BcontractId%7D/get`
- **场景前置** `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-9/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-9/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-9/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff"></a>

### readContractOrder

读取资源详情

- **交互** `interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#sign`
- **关联任务** [`implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3`](tasks.md#implementation-task-7a1abcdedcf07dca7cea6d7983becc94135b9ac367b5eb243ad014570652d3e3) · [`implementation-task-857b3dc4ef50b7462b176c9a063c2dd46dee896583193219200d36fac19bdea1`](tasks.md#implementation-task-857b3dc4ef50b7462b176c9a063c2dd46dee896583193219200d36fac19bdea1) · [`implementation-task-3e734ef65eb5a66b442b92c9cc09d0c6b3f5fb3db12dd6d7c4b9b75c3aff9188`](tasks.md#implementation-task-3e734ef65eb5a66b442b92c9cc09d0c6b3f5fb3db12dd6d7c4b9b75c3aff9188)
- **关联操作** `readContractOrder`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/9` · `implementation` `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`、`["interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`） · `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`、`["interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff","read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`）
- **任务缺口** `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`、`["interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`） · `missing-source` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`、`["interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff","read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`）
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.id` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.signed_at` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.quantity` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.total_minor` · 来源 `service`

<a id="cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177--interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff--b61f1d621deaea876053781e5448a1737db95b3553e924617512a9f887f938ce"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-10`

- **故事步骤** `read.context-order-52b090567f13` · `get-10`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `readContractOrder` · `GET /orders/{contractId}` · `#/paths/~1orders~1%7BcontractId%7D/get`
- **场景前置** `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-10/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-10/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-10/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`](slices/cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1.json)

<a id="cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0"></a>

### readConfirmationShipment

读取资源详情

- **交互** `interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#shipped`
- **关联任务** [`implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea`](tasks.md#implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea) · [`implementation-task-2f1a2421709cf31f8d8f7e5f1473b96faffc70b88914130a069f8c4eae55bcf9`](tasks.md#implementation-task-2f1a2421709cf31f8d8f7e5f1473b96faffc70b88914130a069f8c4eae55bcf9) · [`implementation-task-6de83be4128e4609a448462c144a6544a866745a7d59a94127aeee480ce9b926`](tasks.md#implementation-task-6de83be4128e4609a448462c144a6544a866745a7d59a94127aeee480ce9b926)
- **关联操作** `readConfirmationShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/7` · `implementation` `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`、`["interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0","read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`、`["interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f","read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`、`["interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0","read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`、`["interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f","read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`）
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.id` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.confirmed_at` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.shipped_quantity` · 来源 `service`

<a id="cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0--62d23c0e0a2e7fdfb3a7407ca0ba3fd5b521450374a310e839fda64472ef6053"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-8`

- **故事步骤** `read.context-order-52b090567f13` · `get-8`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **场景前置** `whole-shipment#shipped`
- **资源绑定** `shipmentConfirmationId` 来自 `read_3_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-8/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-8/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f"></a>

### readConfirmationShipment

读取资源详情

- **交互** `interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#shipped`
- **关联任务** [`implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea`](tasks.md#implementation-task-a7844f77f7f8c6d51dbd835e873761e06d83d1cd32a3a94e4ab668e5845216ea) · [`implementation-task-2f1a2421709cf31f8d8f7e5f1473b96faffc70b88914130a069f8c4eae55bcf9`](tasks.md#implementation-task-2f1a2421709cf31f8d8f7e5f1473b96faffc70b88914130a069f8c4eae55bcf9) · [`implementation-task-6de83be4128e4609a448462c144a6544a866745a7d59a94127aeee480ce9b926`](tasks.md#implementation-task-6de83be4128e4609a448462c144a6544a866745a7d59a94127aeee480ce9b926)
- **关联操作** `readConfirmationShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/6` · `implementation` `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`、`["interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0","read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`、`["interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f","read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`、`["interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0","read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`、`["interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f","read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`）
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.id` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.confirmed_at` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.shipped_quantity` · 来源 `service`

<a id="cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1--interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f--3852414aa64d751528db0cf7a575913a5ab554d906e139a5b71bdfab731859b6"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-7`

- **故事步骤** `read.context-order-52b090567f13` · `get-7`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **场景前置** `whole-shipment#shipped`
- **资源绑定** `shipmentConfirmationId` 来自 `read_3_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-7/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-7/schema` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`](slices/cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64.json)

<a id="cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90"></a>

### read-from-request.shipmentConfirmationShipment

读取资源详情

- **交互** `interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#shipped` · `whole-shipment#sign`
- **关联任务** [`implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5`](tasks.md#implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5) · [`implementation-task-d9a024612b8aba42ee1f378e4382f1df49cc0679df03de27bf377f73082484a4`](tasks.md#implementation-task-d9a024612b8aba42ee1f378e4382f1df49cc0679df03de27bf377f73082484a4) · [`implementation-task-afec11846d171a6ecf20786e334ef245652b0dd853a65c8d97460c28d51a3803`](tasks.md#implementation-task-afec11846d171a6ecf20786e334ef245652b0dd853a65c8d97460c28d51a3803)
- **关联操作** `read-from-request.shipmentConfirmationShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/4` · `implementation` `route.read-from-45e0a669-c0d6-5cad-acd8-ccdfd85aa693.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`、`["interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90","read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`、`["interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`、`["interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90","read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`、`["interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`）
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.id` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.confirmed_at` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.shipped_quantity` · 来源 `service`

<a id="cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90--fd9dedc14340f066db8ca7247cb78ca33d24928784afcd780e6afdd402ab94ce"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-5`

- **故事步骤** `read.context-order-52b090567f13` · `get-5`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /orders/{contractId}/shipment/confirmation` · `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **场景前置** `whole-shipment#shipped` · `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-5/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d"></a>

### read-from-request.shipmentConfirmationShipment

读取资源详情

- **交互** `interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#shipped` · `whole-shipment#sign`
- **关联任务** [`implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5`](tasks.md#implementation-task-8d8ceb938dcf7a02e656a2bda2a0dbd2b323708c23ababe524e43964708086c5) · [`implementation-task-d9a024612b8aba42ee1f378e4382f1df49cc0679df03de27bf377f73082484a4`](tasks.md#implementation-task-d9a024612b8aba42ee1f378e4382f1df49cc0679df03de27bf377f73082484a4) · [`implementation-task-afec11846d171a6ecf20786e334ef245652b0dd853a65c8d97460c28d51a3803`](tasks.md#implementation-task-afec11846d171a6ecf20786e334ef245652b0dd853a65c8d97460c28d51a3803)
- **关联操作** `read-from-request.shipmentConfirmationShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/5` · `implementation` `route.read-from-45e0a669-c0d6-5cad-acd8-ccdfd85aa693.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`、`["interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90","read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`、`["interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`、`["interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90","read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`、`["interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`）
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.id` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.confirmed_at` · 来源 `service`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.shipped_quantity` · 来源 `service`

<a id="cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64--interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d--61d0ace75aa545d47a7587f64c7dbcf971d61a1a90b676cf725c69ff3b7e72ae"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-6`

- **故事步骤** `read.context-order-52b090567f13` · `get-6`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /orders/{contractId}/shipment/confirmation` · `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **场景前置** `whole-shipment#shipped` · `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-6/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`](slices/cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78.json)

<a id="cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a"></a>

### read-from-contract.orderRequestShipment

读取资源详情

- **交互** `interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#request` · `whole-shipment#sign`
- **关联任务** [`implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba`](tasks.md#implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba) · [`implementation-task-324b9f6fd5c79eaff8957a790f54b17d0576ca6719f962696028ee422f970952`](tasks.md#implementation-task-324b9f6fd5c79eaff8957a790f54b17d0576ca6719f962696028ee422f970952) · [`implementation-task-d552e542bc1fbe7233a84cb1093cd0e1b8d672a1c7cdebad975e1d254d0668de`](tasks.md#implementation-task-d552e542bc1fbe7233a84cb1093cd0e1b8d672a1c7cdebad975e1d254d0668de)
- **关联操作** `read-from-contract.orderRequestShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/3` · `implementation` `route.read-from-c63680de-e3a5-53fb-a5ed-fc6791d94f58.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1orders~1%7BcontractId%7D~1shipment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`、`["interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`） · `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`、`["interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73","read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`、`["interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`） · `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`、`["interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73","read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`）
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.id` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.started_at` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a--dc8cdd4efde1bb6d998ad5f7523f8a193b5d635bcd11a8953531a77d58d4be14"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-4`

- **故事步骤** `read.context-order-52b090567f13` · `get-4`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `read-from-contract.orderRequestShipment` · `GET /orders/{contractId}/shipment` · `#/paths/~1orders~1%7BcontractId%7D~1shipment/get`
- **场景前置** `whole-shipment#request` · `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-4/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73"></a>

### read-from-contract.orderRequestShipment

读取资源详情

- **交互** `interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#request` · `whole-shipment#sign`
- **关联任务** [`implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba`](tasks.md#implementation-task-bf30072e3e7d22f89393bd44df00fc3b73730f110813e3fafcbb4a4ecadc1dba) · [`implementation-task-324b9f6fd5c79eaff8957a790f54b17d0576ca6719f962696028ee422f970952`](tasks.md#implementation-task-324b9f6fd5c79eaff8957a790f54b17d0576ca6719f962696028ee422f970952) · [`implementation-task-d552e542bc1fbe7233a84cb1093cd0e1b8d672a1c7cdebad975e1d254d0668de`](tasks.md#implementation-task-d552e542bc1fbe7233a84cb1093cd0e1b8d672a1c7cdebad975e1d254d0668de)
- **关联操作** `read-from-contract.orderRequestShipment`
- **来源** `story` `read.context-order-52b090567f13` `#/steps/2` · `implementation` `route.read-from-c63680de-e3a5-53fb-a5ed-fc6791d94f58.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1orders~1%7BcontractId%7D~1shipment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`、`["interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`） · `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`、`["interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73","read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`、`["interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`） · `missing-source` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`、`["interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73","read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`）
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.id` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.started_at` · 来源 `service`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78--interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73--73faf1d964cc65d3e4bf185c281e292bb8f5af2d05b6f75bd43b565f6acc37e6"></a>

#### `read.context-order-52b090567f13` / `read.context-order-52b090567f13#get-3`

- **故事步骤** `read.context-order-52b090567f13` · `get-3`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `read-from-contract.orderRequestShipment` · `GET /orders/{contractId}/shipment` · `#/paths/~1orders~1%7BcontractId%7D~1shipment/get`
- **场景前置** `whole-shipment#request` · `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **HTTP 义务** `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-3/link/self` · `read.context-order-52b090567f13/read.context-order-52b090567f13%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5"></a>

## 登记整单发货回执

能力卡 [`cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5`](slices/cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5.json)

<a id="cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5--interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820"></a>

### confirmConfirmationShipment

发货方在窗口内一次发齐四件。

- **交互** `interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820`
- **角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **业务前置** `whole-shipment#request` · `whole-shipment#shipped#discover`
- **关联任务** [`implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d`](tasks.md#implementation-task-b7363f8ed2b87c126b67a2997edeb01640e9c04507e3da6e256036f68567696d) · [`implementation-task-9d84c3b106bb93be8d213fe0225167c0dcba3c4d649599dd83f6742860df7782`](tasks.md#implementation-task-9d84c3b106bb93be8d213fe0225167c0dcba3c4d649599dd83f6742860df7782) · [`implementation-task-fff72c5dc40843893f105e54e11767532de465c3b2d48e9a0c96dede4508afa2`](tasks.md#implementation-task-fff72c5dc40843893f105e54e11767532de465c3b2d48e9a0c96dede4508afa2)
- **关联操作** `confirmConfirmationShipment`
- **来源** `story` `whole-shipment` `#/steps/2` · `implementation` `route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated","whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__shipped__state-duplicate-singleton","whole-shipment__neg__shipped__state-duplicate-singleton#reject"]`
- **输入责任** `shipped_quantity` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d` · 来源 `service` · 详情读取 `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.id` · 来源 `service` · 详情读取 `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.confirmed_at` · 来源 `service` · 详情读取 `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **结果** `accepted` · `e58502ac-4f19-53c8-ac1c-c9f2677da29d.shipped_quantity` · 来源 `service` · 详情读取 `route.read.e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **失败与恢复** `authorization` · `["whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated","whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["whole-shipment__neg__shipped__state-duplicate-singleton","whole-shipment__neg__shipped__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5--interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820--45a7939f18ec1e21ad06e9b71f27cc00a7bfe81911de75e9f09e364c024d9447"></a>

#### `whole-shipment` / `whole-shipment#shipped`

- **故事步骤** `whole-shipment` · `shipped`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `confirmConfirmationShipment` · `POST /orders/{contractId}/shipment/confirmation` · `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `whole-shipment#shipped#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `whole-shipment#request` · `whole-shipment#shipped#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-01T12:00:00Z"` · `service-time` · `$["id"]` = `"shipment-receipt-2026-09-01120000"` · `service-id` · `$["shipped_quantity"]` = `4` · `derived`
- **HTTP 义务** `whole-shipment/whole-shipment%23shipped/identity` · `whole-shipment/whole-shipment%23shipped/json-equal/%24%5B%22confirmed_at%22%5D` · `whole-shipment/whole-shipment%23shipped/json-equal/%24%5B%22id%22%5D` · `whole-shipment/whole-shipment%23shipped/json-equal/%24%5B%22shipped_quantity%22%5D` · `whole-shipment/whole-shipment%23shipped/link/curies` · `whole-shipment/whole-shipment%23shipped/link/ev%3Acontract` · `whole-shipment/whole-shipment%23shipped/link/ev%3Arequest` · `whole-shipment/whole-shipment%23shipped/link/self` · `whole-shipment/whole-shipment%23shipped/location` · `whole-shipment/whole-shipment%23shipped/schema` · `whole-shipment/whole-shipment%23shipped/status`
- **客户端验收场景** `["interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820","whole-shipment","whole-shipment#shipped"]` · `story` `whole-shipment` `#/steps/2` · `implementation` `route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated","whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__shipped__state-duplicate-singleton","whole-shipment__neg__shipped__state-duplicate-singleton#reject"]` · `acceptance` `["whole-shipment","whole-shipment#shipped"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-1d000eb8804f837d9d64e8be761139410018dfa81333ef7c3d77939a50547587`
- **停止条件** `e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **客户端义务** `client-obligation-1d000eb8804f837d9d64e8be761139410018dfa81333ef7c3d77939a50547587` · `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","shipped_quantity"]}` · 来源 HTTP 义务 `whole-shipment/whole-shipment%23shipped/status`
- **待确认** `confirmed_at`、`id`、`shipped_quantity` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-e58502ac-4f19-53c8-a-e9291b31f3ee2a4245d6ac1e02bcdb3338a576bd85a0d46b994933a03b2258e5--interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820--10fd5674b9b0ebb34788dec513914ad36c75fe413a74cd1cacf7549e73985a57"></a>

#### `read.context-order-52b090567f13` / `whole-shipment#shipped`

- **故事步骤** `whole-shipment` · `shipped`
- **执行角色** `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4`
- **入口操作** `confirmConfirmationShipment` · `POST /orders/{contractId}/shipment/confirmation` · `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `whole-shipment#shipped#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `whole-shipment#request` · `whole-shipment#shipped#discover`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-01T12:00:00Z"` · `service-time` · `$["id"]` = `"shipment-receipt-2026-09-01120000"` · `service-id` · `$["shipped_quantity"]` = `4` · `derived`
- **HTTP 义务** `read.context-order-52b090567f13/whole-shipment%23shipped/identity` · `read.context-order-52b090567f13/whole-shipment%23shipped/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-order-52b090567f13/whole-shipment%23shipped/json-equal/%24%5B%22id%22%5D` · `read.context-order-52b090567f13/whole-shipment%23shipped/json-equal/%24%5B%22shipped_quantity%22%5D` · `read.context-order-52b090567f13/whole-shipment%23shipped/link/curies` · `read.context-order-52b090567f13/whole-shipment%23shipped/link/ev%3Acontract` · `read.context-order-52b090567f13/whole-shipment%23shipped/link/ev%3Arequest` · `read.context-order-52b090567f13/whole-shipment%23shipped/link/self` · `read.context-order-52b090567f13/whole-shipment%23shipped/location` · `read.context-order-52b090567f13/whole-shipment%23shipped/schema` · `read.context-order-52b090567f13/whole-shipment%23shipped/status`
- **客户端验收场景** `["interaction-c68cff79fd2e8290cf52bace3dae1eb3dd3b928ebfbb7f91744a23e4ba099820","read.context-order-52b090567f13","whole-shipment#shipped"]` · `story` `whole-shipment` `#/steps/2` · `implementation` `route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d` `#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated","whole-shipment__http__shipped__route.confirm.e58502ac-4f19-53c8-ac1c-c9f2677da29d__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__shipped__state-duplicate-singleton","whole-shipment__neg__shipped__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-order-52b090567f13","whole-shipment#shipped"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-4b587ad58805ca366656748afb2ea9458725ceb07468e367773dcaae3abf0350`
- **停止条件** `e58502ac-4f19-53c8-ac1c-c9f2677da29d`
- **客户端义务** `client-obligation-4b587ad58805ca366656748afb2ea9458725ceb07468e367773dcaae3abf0350` · `7de4e6c3-a1b2-5ee3-a760-6dbf544393f4` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","shipped_quantity"]}` · 来源 HTTP 义务 `read.context-order-52b090567f13/whole-shipment%23shipped/status`
- **待确认** `confirmed_at`、`id`、`shipped_quantity` 的界面展示要求尚未声明。

<a id="cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7"></a>

## 发起整单发货申请，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7`](slices/cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7.json)

<a id="cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7--interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f"></a>

### requestRequestShipment

订货方按照订单申请整单发货。

- **交互** `interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **业务前置** `whole-shipment#sign`
- **关联任务** [`implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830`](tasks.md#implementation-task-0fe4a677b4df66685c221c24d58e883c7b3761ebf6c83097a126de9c681ab830) · [`implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3`](tasks.md#implementation-task-8860875779f22daa15275f7c929da3198c1dade5878f42d7080c4816c715ccf3) · [`implementation-task-366a6fb40daf4bb356a11535b092d8dc43068e65b4686d40c0e24529cbc5eab9`](tasks.md#implementation-task-366a6fb40daf4bb356a11535b092d8dc43068e65b4686d40c0e24529cbc5eab9)
- **关联操作** `requestRequestShipment`
- **来源** `story` `whole-shipment` `#/steps/1` · `implementation` `route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated","whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__request__state-duplicate-singleton","whole-shipment__neg__request__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693` · 来源 `service` · 详情读取 `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.id` · 来源 `service` · 详情读取 `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.started_at` · 来源 `service` · 详情读取 `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **结果** `accepted` · `45e0a669-c0d6-5cad-acd8-ccdfd85aa693.expired_at` · 来源 `service` · 详情读取 `route.read.45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **失败与恢复** `authorization` · `["whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated","whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["whole-shipment__neg__request__state-duplicate-singleton","whole-shipment__neg__request__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7--interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f--ea49d31f3d7499ea04ecc4440510bb6bd9f2489479364446cdde3e225a1fe72d"></a>

#### `whole-shipment` / `whole-shipment#request`

- **故事步骤** `whole-shipment` · `request`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `requestRequestShipment` · `POST /orders/{contractId}/shipment` · `#/paths/~1orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `whole-shipment#sign` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `derived` · `$["id"]` = `"shipment-request-2026-09-01100000"` · `service-id` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `service-time`
- **HTTP 义务** `whole-shipment/whole-shipment%23request/identity` · `whole-shipment/whole-shipment%23request/json-equal/%24%5B%22expired_at%22%5D` · `whole-shipment/whole-shipment%23request/json-equal/%24%5B%22id%22%5D` · `whole-shipment/whole-shipment%23request/json-equal/%24%5B%22started_at%22%5D` · `whole-shipment/whole-shipment%23request/link/curies` · `whole-shipment/whole-shipment%23request/link/ev%3Aconfirm-shipment` · `whole-shipment/whole-shipment%23request/link/ev%3Acontract` · `whole-shipment/whole-shipment%23request/link/self` · `whole-shipment/whole-shipment%23request/location` · `whole-shipment/whole-shipment%23request/schema` · `whole-shipment/whole-shipment%23request/status`
- **客户端验收场景** `["interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f","whole-shipment","whole-shipment#request"]` · `story` `whole-shipment` `#/steps/1` · `implementation` `route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated","whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__request__state-duplicate-singleton","whole-shipment__neg__request__state-duplicate-singleton#reject"]` · `acceptance` `["whole-shipment","whole-shipment#request"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-12245293fcd697f66e6173d971c64c2599de5e941cb567443f2f4208e37fb9a5`
- **停止条件** `45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **客户端义务** `client-obligation-12245293fcd697f66e6173d971c64c2599de5e941cb567443f2f4208e37fb9a5` · `9585a5ab-7019-5067-ab54-051836b482b6` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `whole-shipment/whole-shipment%23request/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-45e0a669-c0d6-5cad-a-c379fe15fcbceb8131dab25b64e1c9328fdf5ee487e2bf77009f640c75895ab7--interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f--c36c3d48019b8b7578d9495347ee56dfbf2483fda5592ee4be0f9fd330d7757f"></a>

#### `read.context-order-52b090567f13` / `whole-shipment#request`

- **故事步骤** `whole-shipment` · `request`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `requestRequestShipment` · `POST /orders/{contractId}/shipment` · `#/paths/~1orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `whole-shipment#sign` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `whole-shipment#sign`
- **资源绑定** `contractId` 来自 `whole-shipment_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-09-02T10:00:00Z"` · `derived` · `$["id"]` = `"shipment-request-2026-09-01100000"` · `service-id` · `$["started_at"]` = `"2026-09-01T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-order-52b090567f13/whole-shipment%23request/identity` · `read.context-order-52b090567f13/whole-shipment%23request/json-equal/%24%5B%22expired_at%22%5D` · `read.context-order-52b090567f13/whole-shipment%23request/json-equal/%24%5B%22id%22%5D` · `read.context-order-52b090567f13/whole-shipment%23request/json-equal/%24%5B%22started_at%22%5D` · `read.context-order-52b090567f13/whole-shipment%23request/link/curies` · `read.context-order-52b090567f13/whole-shipment%23request/link/ev%3Aconfirm-shipment` · `read.context-order-52b090567f13/whole-shipment%23request/link/ev%3Acontract` · `read.context-order-52b090567f13/whole-shipment%23request/link/self` · `read.context-order-52b090567f13/whole-shipment%23request/location` · `read.context-order-52b090567f13/whole-shipment%23request/schema` · `read.context-order-52b090567f13/whole-shipment%23request/status`
- **客户端验收场景** `["interaction-1fe24bb2c707135f4780134451c7f592787d3d938c854b566365a000b46fbd5f","read.context-order-52b090567f13","whole-shipment#request"]` · `story` `whole-shipment` `#/steps/1` · `implementation` `route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693` `#/paths/~1orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated","whole-shipment__http__request__route.request.45e0a669-c0d6-5cad-acd8-ccdfd85aa693__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__request__state-duplicate-singleton","whole-shipment__neg__request__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-order-52b090567f13","whole-shipment#request"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-438b6ac14929440937951b76ce5e5790549db590a5fe3f256c3767bd3f664780`
- **停止条件** `45e0a669-c0d6-5cad-acd8-ccdfd85aa693`
- **客户端义务** `client-obligation-438b6ac14929440937951b76ce5e5790549db590a5fe3f256c3767bd3f664780` · `9585a5ab-7019-5067-ab54-051836b482b6` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-order-52b090567f13/whole-shipment%23request/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97"></a>

## 签署商品订单，双方权责自此成立

能力卡 [`cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97`](slices/cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97.json)

<a id="cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97--interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29"></a>

### signContractOrder

订货方与发货方签署四件商品的订单。标准折扣后总价为 3800 分。

- **交互** `interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29`
- **角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **关联任务** [`implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e`](tasks.md#implementation-task-dc88c1943f70309fc565f342d37e9df2c42607682726ae36ed96feb5bdbe3a5e) · [`implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115`](tasks.md#implementation-task-54af3128988aea17662cdb1716a5a56aafbb76779734574290645d9001554115) · [`implementation-task-a8c6c8386c50d0d2a326412ee34882efdf5bdc8d91208fba87a450aa7edbb0cf`](tasks.md#implementation-task-a8c6c8386c50d0d2a326412ee34882efdf5bdc8d91208fba87a450aa7edbb0cf)
- **关联操作** `signContractOrder`
- **来源** `story` `whole-shipment` `#/steps/0` · `implementation` `route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders/post` · `acceptance` `["whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated","whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__sign__input-missing-required-quantity","whole-shipment__neg__sign__input-missing-required-quantity#reject"]`
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `total_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.id` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.signed_at` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.quantity` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.unit_price_minor` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **结果** `accepted` · `c63680de-e3a5-53fb-a5ed-fc6791d94f58.total_minor` · 来源 `service` · 详情读取 `route.read.c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **失败与恢复** `authorization` · `["whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated","whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["whole-shipment__neg__sign__input-missing-required-quantity","whole-shipment__neg__sign__input-missing-required-quantity#reject"]` · input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97--interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29--c87de4c35127065769f88945cea1a045ae2c7fafa10146d28ceb7bed18c9850d"></a>

#### `whole-shipment` / `whole-shipment#sign`

- **故事步骤** `whole-shipment` · `sign`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `signContractOrder` · `POST /orders` · `#/paths/~1orders/post`
- **用例请求值** `quantity` = `4` · `unit_price_minor` = `1000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-shipment`
- **详情读取** `readContractOrder` · `GET /orders/{contractId}` · `#/paths/~1orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"order-2026-09-01090000"` · `service-id` · `$["quantity"]` = `4` · `caller` · `$["signed_at"]` = `"2026-09-01T09:00:00Z"` · `service-time` · `$["total_minor"]` = `3800` · `derived` · `$["unit_price_minor"]` = `1000` · `caller`
- **HTTP 义务** `whole-shipment/whole-shipment%23sign/identity` · `whole-shipment/whole-shipment%23sign/json-equal/%24%5B%22id%22%5D` · `whole-shipment/whole-shipment%23sign/json-equal/%24%5B%22quantity%22%5D` · `whole-shipment/whole-shipment%23sign/json-equal/%24%5B%22signed_at%22%5D` · `whole-shipment/whole-shipment%23sign/json-equal/%24%5B%22total_minor%22%5D` · `whole-shipment/whole-shipment%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `whole-shipment/whole-shipment%23sign/link/collection` · `whole-shipment/whole-shipment%23sign/link/curies` · `whole-shipment/whole-shipment%23sign/link/ev%3Arequest-shipment` · `whole-shipment/whole-shipment%23sign/link/self` · `whole-shipment/whole-shipment%23sign/location` · `whole-shipment/whole-shipment%23sign/schema` · `whole-shipment/whole-shipment%23sign/status`
- **客户端验收场景** `["interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29","whole-shipment","whole-shipment#sign"]` · `story` `whole-shipment` `#/steps/0` · `implementation` `route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders/post` · `acceptance` `["whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated","whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__sign__input-missing-required-quantity","whole-shipment__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["whole-shipment","whole-shipment#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `unit_price_minor` → 执行 `signContractOrder` → 观察 `client-obligation-928dd0a12080013c21bd010008ccb3b92c70ceb98704dd53770af941fc79cbac`
- **停止条件** `c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **客户端义务** `client-obligation-928dd0a12080013c21bd010008ccb3b92c70ceb98704dd53770af941fc79cbac` · `9585a5ab-7019-5067-ab54-051836b482b6` · `after-action` · `request` · `signContractOrder` · `real-client` · 预期 `{"fields":{"quantity":4,"unit_price_minor":1000},"forbidden":["id","signed_at","total_minor"]}` · 来源 HTTP 义务 `whole-shipment/whole-shipment%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`total_minor`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-c63680de-e3a5-53fb-a5ed-fc679-c60c8f2e813f52c20c0ed27bac21738b5df2d3bbec74f63f1e89fdb747cb4e97--interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29--3871b1e2fb0813b677cbb7e508b4a552b2780c8c21960cad9f66bf59f577a55c"></a>

#### `read.context-order-52b090567f13` / `whole-shipment#sign`

- **故事步骤** `whole-shipment` · `sign`
- **执行角色** `9585a5ab-7019-5067-ab54-051836b482b6`
- **入口操作** `signContractOrder` · `POST /orders` · `#/paths/~1orders/post`
- **用例请求值** `quantity` = `4` · `unit_price_minor` = `1000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-shipment`
- **详情读取** `readContractOrder` · `GET /orders/{contractId}` · `#/paths/~1orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"order-2026-09-01090000"` · `service-id` · `$["quantity"]` = `4` · `caller` · `$["signed_at"]` = `"2026-09-01T09:00:00Z"` · `service-time` · `$["total_minor"]` = `3800` · `derived` · `$["unit_price_minor"]` = `1000` · `caller`
- **HTTP 义务** `read.context-order-52b090567f13/whole-shipment%23sign/identity` · `read.context-order-52b090567f13/whole-shipment%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-order-52b090567f13/whole-shipment%23sign/json-equal/%24%5B%22quantity%22%5D` · `read.context-order-52b090567f13/whole-shipment%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-order-52b090567f13/whole-shipment%23sign/json-equal/%24%5B%22total_minor%22%5D` · `read.context-order-52b090567f13/whole-shipment%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-order-52b090567f13/whole-shipment%23sign/link/collection` · `read.context-order-52b090567f13/whole-shipment%23sign/link/curies` · `read.context-order-52b090567f13/whole-shipment%23sign/link/ev%3Arequest-shipment` · `read.context-order-52b090567f13/whole-shipment%23sign/link/self` · `read.context-order-52b090567f13/whole-shipment%23sign/location` · `read.context-order-52b090567f13/whole-shipment%23sign/schema` · `read.context-order-52b090567f13/whole-shipment%23sign/status`
- **客户端验收场景** `["interaction-66463b4fbd9ae5116a083c1fab77f1dddab6ef3c83ae0fa3ec78adc51922cd29","read.context-order-52b090567f13","whole-shipment#sign"]` · `story` `whole-shipment` `#/steps/0` · `implementation` `route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58` `#/paths/~1orders/post` · `acceptance` `["whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated","whole-shipment__http__sign__route.sign.c63680de-e3a5-53fb-a5ed-fc6791d94f58__auth-unauthenticated#check"]` · `acceptance` `["whole-shipment__neg__sign__input-missing-required-quantity","whole-shipment__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["read.context-order-52b090567f13","whole-shipment#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `unit_price_minor` → 执行 `signContractOrder` → 观察 `client-obligation-d6a609dab3ab619569a1c5f881bebc9f1851d05c1f285c65b7b616b84aed56f7`
- **停止条件** `c63680de-e3a5-53fb-a5ed-fc6791d94f58`
- **客户端义务** `client-obligation-d6a609dab3ab619569a1c5f881bebc9f1851d05c1f285c65b7b616b84aed56f7` · `9585a5ab-7019-5067-ab54-051836b482b6` · `after-action` · `request` · `signContractOrder` · `real-client` · 预期 `{"fields":{"quantity":4,"unit_price_minor":1000},"forbidden":["id","signed_at","total_minor"]}` · 来源 HTTP 义务 `read.context-order-52b090567f13/whole-shipment%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`total_minor`、`unit_price_minor` 的界面展示要求尚未声明。

## 待确认与未编译

- `unsupported` Service discovery has no separate domain implementation.（`api.root`、`getApiRoot`）
- `missing-observation` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`、`["interaction-2760a199a6e94a4b16bb3d5727c43c6ff0566c55f1f11f1be206ee20dc004a5c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-1"]`）
- `missing-observation` No authored client observation for listContractOrder.（`cap-read-route-list-c63680de-e3a5-53fb-a5ed--1008353ba44ac60d3550cceb32f454d54e6d6d908e08d0d047baf5d9bb5df209`、`interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`、`["interaction-40476a1360f81d79d586cee7674659cca8d2d3eb046b5c8dce87b5e8e86b8417","read.context-order-52b090567f13","read.context-order-52b090567f13#get-2"]`）
- `missing-observation` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`、`["interaction-ab74adaf103dda1b7c39d172257beba08f28dc9cdd16b31f5e2af5887a3a003a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-11"]`）
- `missing-observation` No authored client observation for readRequestShipment.（`cap-read-route-read-45e0a669-c0d6-5cad-acd8--cc8ba40927ab88fdfb3566a57e39c98978ea955ba090cb3db61e89003b0c029c`、`interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`、`["interaction-fe921f35bdd5cee1929a72321222baa66cb03a5223b67c4a884d7c99a1ee703c","read.context-order-52b090567f13","read.context-order-52b090567f13#get-12"]`）
- `missing-observation` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`、`["interaction-b4826d1c71d0eb55e610f7d326610a26d072eebfcbf2112fa4a245317cce889d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-9"]`）
- `missing-observation` No authored client observation for readContractOrder.（`cap-read-route-read-c63680de-e3a5-53fb-a5ed--6388ef028d759cce26aea750add3198a1d2cd20dbe4c4920ac3ae6cc00ddb177`、`interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`、`["interaction-ff3e1b5a309452fce83f7ce2d447441dca194f72f8a87978126849cbddbd2aff","read.context-order-52b090567f13","read.context-order-52b090567f13#get-10"]`）
- `missing-observation` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`、`["interaction-248cbfeb6520050a0099943fe88301cc91a018b17fc67695c4c673c9041cdba0","read.context-order-52b090567f13","read.context-order-52b090567f13#get-8"]`）
- `missing-observation` No authored client observation for readConfirmationShipment.（`cap-read-route-read-e58502ac-4f19-53c8-ac1c--e73c943174bd6824feb3aa0c3fd6797c90c05a377c04c105a277659cb1d24fb1`、`interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`、`["interaction-2cbd42aeb1f2d2820ae36370ed4b2aa8314de816ddee5d61f2c052fa8005ab4f","read.context-order-52b090567f13","read.context-order-52b090567f13#get-7"]`）
- `missing-observation` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`、`["interaction-783dfffd88b5896e63cc4769a69ab07b59da3152d97e7578ce0e6d36c0a33e90","read.context-order-52b090567f13","read.context-order-52b090567f13#get-5"]`）
- `missing-observation` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-45e0a669-c0d6-5cad--d6c9f4eab4d7f41230d7010c48b131509a722d4f270f5b2a4797c15b6dd22c64`、`interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`、`["interaction-d052add380b44d0b2596ca657f4ed09cd6f7bb6f21cf0bdf97120959b879529d","read.context-order-52b090567f13","read.context-order-52b090567f13#get-6"]`）
- `missing-observation` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`、`["interaction-696bd5b3300c2b457601da200d1dde3ef0dd4324433bc798b22f8a16ce723b3a","read.context-order-52b090567f13","read.context-order-52b090567f13#get-4"]`）
- `missing-observation` No authored client observation for read-from-contract.orderRequestShipment.（`cap-read-route-read-from-c63680de-e3a5-53fb--eba33c1b0e5838b9ec177178b68774d165e19bd738d3874ba1e850c89d5f9f78`、`interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73`、`["read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`、`["interaction-f841c051e4a47052639ebd03751870228dc4787d162761bbfa8bfd7cc850ac73","read.context-order-52b090567f13","read.context-order-52b090567f13#get-3"]`）
