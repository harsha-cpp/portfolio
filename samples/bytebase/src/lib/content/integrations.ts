import { EXTERNAL } from "@/lib/routes";

/** The full integrations catalogue, in the alphabetical order the site lists it. */
export type IntegrationCategory =
  | "Databases"
  | "Identity Providers"
  | "Infrastructure as Code"
  | "AI"
  | "Collaboration"
  | "Log Streaming"
  | "Secret Manager"
  | "ITSM";

export interface Integration {
  name: string;
  category: IntegrationCategory;
  href: string;
  icon: string;
}

export const INTEGRATION_CATEGORIES: IntegrationCategory[] = ["Databases", "Identity Providers", "Infrastructure as Code", "AI", "Collaboration", "Log Streaming", "Secret Manager", "ITSM"];

export const INTEGRATIONS: Integration[] = [
  { name: "AWS Secrets Manager", category: "Secret Manager", href: EXTERNAL.DOCS, icon: "/media/aws-secrets-manager.svg" },
  { name: "Azure DevOps", category: "Infrastructure as Code", href: EXTERNAL.DOCS, icon: "/media/azure-devops.svg" },
  { name: "BigQuery", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/bigquery.svg" },
  { name: "Bitbucket", category: "Infrastructure as Code", href: EXTERNAL.DOCS, icon: "/media/bitbucket.svg" },
  { name: "Cassandra", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/cassandra.svg" },
  { name: "Claude", category: "AI", href: EXTERNAL.DOCS, icon: "/media/claude.svg" },
  { name: "ClickHouse", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/clickhouse.svg" },
  { name: "CockroachDB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/cockroachdb.svg" },
  { name: "Cosmos DB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/cosmosdb.svg" },
  { name: "Custom OIDC", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/oidc.svg" },
  { name: "Databricks", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/databricks.svg" },
  { name: "Datadog", category: "Log Streaming", href: EXTERNAL.DOCS, icon: "/media/datadog.svg" },
  { name: "Discord", category: "Collaboration", href: EXTERNAL.DOCS, icon: "/media/discord.svg" },
  { name: "Doris", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/doris.svg" },
  { name: "DynamoDB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/dynamodb.svg" },
  { name: "Elasticsearch", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/elasticsearch.svg" },
  { name: "Entra ID", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/entra.svg" },
  { name: "Gemini", category: "AI", href: EXTERNAL.DOCS, icon: "/media/gemini.svg" },
  { name: "GitHub", category: "Infrastructure as Code", href: EXTERNAL.DOCS, icon: "/media/github.svg" },
  { name: "GitHub", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/github.svg" },
  { name: "GitLab", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/gitlab.svg" },
  { name: "GitLab", category: "Infrastructure as Code", href: EXTERNAL.DOCS, icon: "/media/gitlab.svg" },
  { name: "Google", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/google.svg" },
  { name: "Google Chat", category: "Collaboration", href: EXTERNAL.DOCS, icon: "/media/google-chat.svg" },
  { name: "Google Secret Manager", category: "Secret Manager", href: EXTERNAL.DOCS, icon: "/media/google-secret-manager.svg" },
  { name: "HashiCorp Vault", category: "Secret Manager", href: EXTERNAL.DOCS, icon: "/media/hashicorp-vault.svg" },
  { name: "Hive", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/hive.svg" },
  { name: "Jira", category: "ITSM", href: EXTERNAL.DOCS, icon: "/media/jira.svg" },
  { name: "Keycloak", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/keycloak.svg" },
  { name: "Logstash", category: "Log Streaming", href: EXTERNAL.DOCS, icon: "/media/logstash.svg" },
  { name: "MariaDB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/mariadb.svg" },
  { name: "MCP", category: "AI", href: EXTERNAL.DOCS, icon: "/media/mcp.svg" },
  { name: "Microsoft Teams", category: "Collaboration", href: EXTERNAL.DOCS, icon: "/media/teams.svg" },
  { name: "MongoDB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/mongodb.svg" },
  { name: "MySQL", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/mysql.svg" },
  { name: "OceanBase", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/oceanbase.svg" },
  { name: "Okta", category: "Identity Providers", href: EXTERNAL.DOCS, icon: "/media/okta.svg" },
  { name: "OpenAI", category: "AI", href: EXTERNAL.DOCS, icon: "/media/openai.svg" },
  { name: "Oracle", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/oracle.svg" },
  { name: "PostgreSQL", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/postgresql.svg" },
  { name: "Redis", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/redis.svg" },
  { name: "Redshift", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/redshift.svg" },
  { name: "Self-hosted LLM", category: "AI", href: EXTERNAL.DOCS, icon: "/media/self-hosted-llm.svg" },
  { name: "ServiceNow", category: "ITSM", href: EXTERNAL.DOCS, icon: "/media/servicenow.svg" },
  { name: "Slack", category: "Collaboration", href: EXTERNAL.DOCS, icon: "/media/slack.svg" },
  { name: "Snowflake", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/snowflake.svg" },
  { name: "Spanner", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/spanner.svg" },
  { name: "Splunk", category: "Log Streaming", href: EXTERNAL.DOCS, icon: "/media/splunk.svg" },
  { name: "SQL Server", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/mssql.svg" },
  { name: "StarRocks", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/starrocks.svg" },
  { name: "Terraform", category: "Infrastructure as Code", href: EXTERNAL.DOCS, icon: "/media/terraform.svg" },
  { name: "TiDB", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/tidb.svg" },
  { name: "Trino", category: "Databases", href: EXTERNAL.DOCS, icon: "/media/trino.svg" },
];
