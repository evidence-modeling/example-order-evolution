# 订单演进 · Order evolution

桌面端可分别打开 `v1` 和 `v2`。已安装 Evidence CLI 时，在这里运行 `evidence diff v1 v2 --format markdown`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch workflows/order-evolution
pnpm nx build cli
```

`v1/` 保留九五折计价与整单发货。`v2/` 保留原入口，新添可重复提交的分批发货申请与独立回执：会员批次按九折计价，非会员批次仍按九五折。两版模型 ID 相同，旧客户端无须提交任何新字段。

两版都从 `GET /` 的 `ev:orders` 发现订单列表，用 `application/problem+json` 返回错误。`v2` 还可以沿订单的 `ev:child-batch-shipments` 读取分批申请，整单发货时该集合为空。切片比较会先核对每份 OpenAPI 文件与同版清单记录的字节摘要，再检查两版的服务入口和错误格式。

在仓库根目录运行：

```sh
pnpm nx build cli
pnpm api:setup
pnpm evidence diff examples/workflows/order-evolution/v1 examples/workflows/order-evolution/v2 --format markdown
pnpm evidence impact --workspace examples/workflows/order-evolution/v2 --baseline-workspace examples/workflows/order-evolution/v1
node examples/workflows/order-evolution/affected-slices.mjs
pnpm example:order-evolution:accept
```

- `pnpm example:order-evolution:diff` 是含构建和原生 `oasdiff` 设置的快捷方式。比较应显示新增分批路由，不报告破坏性变更。
- `affected-slices.mjs` 读取两版 `.evidence/delivery/implementation/` 下的 `manifest.json` 和 `plan.json`，以及对应的单文件 OpenAPI。`Changed`、`Added`、`Removed` 按 `sliceKey` 和 `semanticDigest` 列出直接变化。`Dependents` 分别沿两版的依赖图逆向追踪，因此删除上游时仍能找到旧版依赖方。`Affected` 包含直接变化和这些依赖方。旧签约切片的可导航动作也会变化，即使请求字段没变。示例的两版模型预期得到 6 个新增、3 个语义变化、6 个依赖方和 15 个回归候选。
- `Tool changes` 按 `verificationDigest` 列出验证输入变化，`Tool-only` 列出其中没有业务影响的切片。`Regression candidates` 合并仍在新版中的业务影响、验证变动和执行前置。`affectedTaskIds` 列出两版中需要复核的前端对接、服务实现和验证任务。脚本只读已发布文件，接受两个已导出的工作区路径。`evidence impact` 则从两份保存的模型重建输入。
- `accept` 会为每轮测试启动一份独立的 `v2` 内存参考服务，并调用 `evidence test`。`--gate regression --baseline-workspace examples/workflows/order-evolution/v1` 只跑基线整单路径；`--gate dod` 用同一基线运行新会员分批路径，也会重跑因新增导航而变化的旧路径。演示只选 `smoke` / `happy`，不把示例服务当作生产实现。

打开两个工作区之一，按 `Cmd/Ctrl+3` 回放 `whole-shipment` 或 `member-batches`。用 `pnpm examples:verify` 核对两版发布物。从各自的 `.evidence/INDEX.md` 进入任务目录和交互说明，对照新增分批动作的实例前置。案例运行服务 HTTP 验收。前端团队可按当前角色返回的 HAL 关系，在产品仓库测试整单和分批发货入口。
