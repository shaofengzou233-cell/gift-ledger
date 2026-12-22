"use strict";

// This is the public HTTPS address of the ledger, never a credential.
const ledgerUrl = "";
if (ledgerUrl) {
  const button = document.getElementById("open");
  button.href = ledgerUrl;
  button.hidden = false;
  document.getElementById("status").textContent = "团队成员可以打开账本，记录订单和查看分账。";
}
