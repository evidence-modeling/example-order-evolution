# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **商品订单**
  - 按标准折扣签约并一次发齐 \(whole\-shipment\)

## 商品订单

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
