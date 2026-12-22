export const profile = {
  name: "Aaditee Agrawal", role: "Data Engineer", location: "Gurugram, Haryana",
  email: "aadiagrawal69@gmail.com", github: "https://github.com/Aaditee117",
  linkedin: "https://www.linkedin.com/in/aaditee-agrawal-345a4a25a/", leetcode: "https://leetcode.com/u/Aditee_agrawal/"
};

export const projects = [
  { title: "Medallion Lakehouse & BI Reporting Pipeline", date: "Apr – Jun 2026", featured: true, text: "Bronze-Silver-Gold lakehouse in Microsoft Fabric; PySpark notebooks turn raw ADLS data into curated Delta tables; star schema in Gold; Power BI sales dashboards; scheduling with Azure Data Factory.", tools: ["Microsoft Fabric", "PySpark", "Delta Lake", "Power BI"], github: "https://github.com/Aaditee117/medallion-lakehouse" },
  { title: "Data Pipeline using Microsoft Fabric & PySpark", date: "Jun – Jul 2026", text: "End-to-end batch pipeline with ADLS; Delta Lake and partitioning for storage and query performance.", tools: ["Microsoft Fabric", "PySpark", "ADLS", "Delta Lake"], github: "https://github.com/Aaditee117/lego-data-engineering-project-" },
  { title: "Incremental CDC Data Ingestion Pipeline", date: "Feb – Apr 2026", text: "Azure Data Factory + SQL Server CDC to sync only changed records; SCD Type 2 in PySpark; semi-structured data in Cosmos DB; Docker; schema and data validation.", tools: ["Azure Data Factory", "SQL Server", "Cosmos DB", "Docker"], github: "https://github.com/Aaditee117/Jira-to-azure-migration" }
];

export const skillGroups = {
  Languages: ["Python", "SQL", "C++", "C", "HTML", "CSS"],
  "Data Engineering": ["Microsoft Fabric", "Azure Data Factory", "PySpark", "Delta Lake", "ETL/ELT", "REST APIs", "Data Modeling", "Data Warehousing"],
  "Cloud & Databases": ["Azure", "Blob Storage", "ADLS Gen2", "Cosmos DB", "SQL Server", "MySQL"],
  Analytics: ["Power BI", "DAX", "Excel", "Statistical Data Analysis"],
  "Tools & Other": ["Git/GitHub", "Docker", "CI/CD basics", "Django", "Generative AI"]
};

export const certifications = [
  ["Data & Cloud", "Fabric Analytics Engineer Associate DP-600", "Microsoft", "Aug 2026", "ID 483876460ABB4012"],
  ["Data & Cloud", "Fabric Data Engineer Associate DP-700", "Microsoft", "Jun 2026"],
  ["Data & Cloud", "Azure Fundamentals AZ-900", "Microsoft", "Apr 2026"],
  ["Data & Cloud", "Cloud Computing", "NPTEL", "May 2024"],
  ["Data & Cloud", "SQL: A Practical Introduction for Querying Databases", "Coursera", "Jun 2025"],
  ["AI & ML", "Databricks Certified Generative AI Engineer Associate", "Databricks", "Oct 2026"],
  ["AI & ML", "Machine Learning for All", "University of London", "Oct 2025"],
  ["Programming", "Algorithmic Toolbox", "Coursera", "Jun 2025"],
  ["Programming", "Python for Everybody", "University of Michigan", "Apr 2025"],
  ["Programming", "Django for Everybody", "University of Michigan", "Mar 2025"]
].map(([category, title, issuer, date, id]) => ({ category, title, issuer, date, id }));
