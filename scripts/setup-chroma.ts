// scripts/setup-chroma.ts
async function setup() {
  const base = "http://127.0.0.1:8000";

  const t = await fetch(`${base}/api/v1/tenants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "default_tenant" })
  });
  console.log("Tenant:", t.status);

  const d = await fetch(`${base}/api/v1/databases?tenant=default_tenant`, {
    method: "POST", 
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "default_database" })
  });
  console.log("Database:", d.status);
}

setup();