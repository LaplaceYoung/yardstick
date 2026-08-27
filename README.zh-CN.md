# yardstick

**SWE-bench 测的是 Django。你的 Agent 每天改的是你自己的仓库。**

`yardstick` 从你的 git 历史里挖 FAIL→PASS 的真实 bug，藏起当时的补丁，让任意编码 Agent 重做一遍，然后打出一个数字。

不训练，不买卡，不是 Skill。本地 git + 你现成的测试命令 + 你已经在用的 Agent CLI。

```bash
npm i -g yardstick-eval
cd your-repo
yardstick init
yardstick mine --verify
yardstick run --cmd 'claude -p {prompt}'
```
