# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **商品订单**
  - 会员订单分两批发货 \(member\-batches\)
  - 按标准折扣签约并一次发齐 \(whole\-shipment\)

## 商品订单

<a id="story-member-batches"></a>

### 会员订单分两批发货

**业务目标**：逐步核对会员订单分两批发货中的单据流转、经办责任与履约依据。

#### 1. 订货方签署《商品订单》

2026年9月1日 08:00 UTC · 订货方（零售客户） → 发货方（零售商）

[`signContractOrder`](../delivery/release/openapi.json#/paths/~1orders/post) · `ev:sign-order`

订货方与发货方签署四件商品的订单。标准折扣后总价为 3800 分。

##### 商品订单

- 件数：4
- 单价（分）：1000
- 签订时间：2026年9月1日 08:00 UTC
- 标准折扣后总价（分）：3800（按「标准订单按原价的百分之九十五计价」自动核算）

> **协同待办**：待订货方接续分批发货申请。

#### 2. 订货方发起《分批发货申请》

2026年9月1日 10:00 UTC · 订货方（零售客户） → 发货方（零售商）

[`requestRequestBatchShipment`](../delivery/release/openapi.json#/paths/~1orders~1%7BcontractId%7D~1batch-shipments/post) · `ev:request-batch-shipment`

- **承接第 1 步**：订货方签署《商品订单》

会员申请先发两件。

##### 分批发货申请

- 本批件数：2
- 发起时间：2026年9月1日 10:00 UTC
- 会员等级：member
- 截止时间：2026年9月2日 10:00 UTC（按「分批发货申请的办理时限」自动核算）

> **协同待办**：待发货方于2026年9月2日 10:00 UTC前接续分批发货回执。

#### 3. 发货方确认《分批发货回执》

2026年9月1日 11:00 UTC · 发货方（零售商） → 订货方（零售客户）

[`confirmConfirmationBatchShipment`](../delivery/release/openapi.json#/paths/~1batch-shipment-requests~1%7BbatchShipmentRequestId%7D~1confirmation/post) · `ev:confirm-batch-shipment`

- **承接第 2 步**：订货方发起《分批发货申请》

发货方签发第一批回执，按九折计 1800 分。

##### 分批发货回执

- 确认时间：2026年9月1日 11:00 UTC
- 本批件数：2（按「回执沿用申请的本批件数」自动核算）
- 本批折后金额（分）：1800（按「会员分批按九折，其他批次沿用九五折」自动核算）

#### 4. 订货方发起《分批发货申请》

2026年9月2日 09:00 UTC · 订货方（零售客户） → 发货方（零售商）

[`requestRequestBatchShipment`](../delivery/release/openapi.json#/paths/~1orders~1%7BcontractId%7D~1batch-shipments/post) · `ev:request-batch-shipment`

- **承接第 1 步**：订货方签署《商品订单》

会员申请发送剩余两件。

##### 分批发货申请

- 本批件数：2
- 发起时间：2026年9月2日 09:00 UTC
- 会员等级：member
- 截止时间：2026年9月3日 09:00 UTC（按「分批发货申请的办理时限」自动核算）

> **协同待办**：待发货方于2026年9月3日 09:00 UTC前接续分批发货回执。

#### 5. 发货方确认《分批发货回执》

2026年9月2日 10:00 UTC · 发货方（零售商） → 订货方（零售客户）

[`confirmConfirmationBatchShipment`](../delivery/release/openapi.json#/paths/~1batch-shipment-requests~1%7BbatchShipmentRequestId%7D~1confirmation/post) · `ev:confirm-batch-shipment`

- **承接第 4 步**：订货方发起《分批发货申请》

发货方签发第二批回执，两批共四件。

##### 分批发货回执

- 确认时间：2026年9月2日 10:00 UTC
- 本批件数：2（按「回执沿用申请的本批件数」自动核算）
- 本批折后金额（分）：1800（按「会员分批按九折，其他批次沿用九五折」自动核算）

<a id="story-whole-shipment"></a>

### 按标准折扣签约并一次发齐

**业务目标**：逐步核对按标准折扣签约并一次发齐中的单据流转、经办责任与履约依据。

#### 1. 订货方签署《商品订单》

2026年9月1日 09:00 UTC · 订货方（零售客户） → 发货方（零售商）

[`signContractOrder`](../delivery/release/openapi.json#/paths/~1orders/post) · `ev:sign-order`

订货方与发货方签署四件商品的订单。标准折扣后总价为 3800 分。

##### 商品订单

- 件数：4
- 单价（分）：1000
- 签订时间：2026年9月1日 09:00 UTC
- 标准折扣后总价（分）：3800（按「标准订单按原价的百分之九十五计价」自动核算）

> **协同待办**：待订货方接续整单发货申请。

#### 2. 订货方发起《整单发货申请》

2026年9月1日 10:00 UTC · 订货方（零售客户） → 发货方（零售商）

[`requestRequestShipment`](../delivery/release/openapi.json#/paths/~1orders~1%7BcontractId%7D~1shipment/post) · `ev:request-shipment`

- **承接第 1 步**：订货方签署《商品订单》

订货方按照订单申请整单发货。

##### 整单发货申请

- 发起时间：2026年9月1日 10:00 UTC
- 截止时间：2026年9月2日 10:00 UTC（按「整单发货申请的办理时限」自动核算）

> **协同待办**：待发货方于2026年9月2日 10:00 UTC前接续整单发货回执。

#### 3. 发货方确认《整单发货回执》

2026年9月1日 12:00 UTC · 发货方（零售商） → 订货方（零售客户）

[`confirmConfirmationShipment`](../delivery/release/openapi.json#/paths/~1orders~1%7BcontractId%7D~1shipment~1confirmation/post) · `ev:confirm-shipment`

- **承接第 2 步**：订货方发起《整单发货申请》

发货方在窗口内一次发齐四件。

##### 整单发货回执

- 确认时间：2026年9月1日 12:00 UTC
- 发货件数：4（按「整单发货数量等于订单件数」自动核算）
