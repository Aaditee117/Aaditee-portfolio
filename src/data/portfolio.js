export const profile = {
  name: "Aaditee Agrawal", role: "Software & Data Engineer", location: "Gurugram, Haryana",
  email: "aadiagrawal69@gmail.com", github: "https://github.com/Aaditee117",
  linkedin: "https://www.linkedin.com/in/aaditee-agrawal-345a4a25a/", leetcode: "https://leetcode.com/u/Aditee_agrawal/"
};

export const projects = [
  { title: "OptiStudio — AI-Powered Presales Platform", track: "software-ai", category: "Software engineering · AI", featured: true, text: "Developed an AI-powered presales solution that converts project inputs such as meeting transcripts, emails, and SRS documents into structured deliverables, including architecture diagrams, presentation decks, and Azure cost estimates. Built a React and TypeScript frontend with Python and C# microservices, REST APIs, Azure OpenAI integration, and role-based access control.", tools: [".NET 10", "React", "TypeScript", "SQL Server"], github: "https://github.com/Aaditee117/artifact-generator-agent" },
  { title: "MailMint — Local Job Application Assistant", track: "software-ai", category: "Software engineering · AI", featured: true, text: "Built a local Python assistant that streamlines job applications by matching resumes to job descriptions, generating tailored LaTeX resumes, organizing application records, and preparing personalized referral emails with a review-and-confirm workflow before sending.", tools: ["Python", "Automation", "LaTeX", "Excel"], github: "https://github.com/Aaditee117/Mailmint", private: true },
  { title: "Jira to Azure DevOps Migration Tool", track: "software-ai", category: "Software engineering · Integrations", featured: true, text: "Built a full-stack tool to preview and migrate Jira work items to Azure DevOps. It maps issue types, statuses, and priorities, supports dry runs, and reports success or failure for each migrated item. Developed with FastAPI and a lightweight JavaScript frontend.", tools: ["Python", "FastAPI", "Jira REST API", "Azure DevOps REST API", "JavaScript"], github: "https://github.com/Aaditee117/Jira-to-azure-migration" },
  { title: "Medallion Lakehouse & BI Reporting Pipeline", track: "data-analytics", category: "Data engineering", featured: true, text: "Designed a Bronze-Silver-Gold lakehouse in Microsoft Fabric, transforming raw ADLS data into curated Delta tables through PySpark notebooks. Developed a Gold-layer star schema and integrated it with Power BI to deliver structured reporting and business insights.", tools: ["Microsoft Fabric", "PySpark", "Delta Lake", "Power BI"], github: "https://github.com/Aaditee117/medallion-lakehouse" },
  { title: "Data Pipeline using Microsoft Fabric & PySpark", track: "data-analytics", category: "Data engineering", text: "Developed an end-to-end batch processing pipeline using Azure Data Lake Storage and PySpark, implementing data ingestion, transformation, and Delta Lake storage. Applied partitioning strategies to organize large datasets and support efficient downstream querying.", tools: ["Microsoft Fabric", "PySpark", "ADLS", "Delta Lake"], github: "https://github.com/Aaditee117/lego-data-engineering-project-" },
  { title: "Incremental CDC Data Ingestion Pipeline", track: "data-analytics", category: "Data engineering", text: "Implemented an incremental ingestion workflow using SQL Server Change Data Capture and Azure Data Factory to process changed records. Applied SCD Type 2 transformations in PySpark, with schema validation and data quality checks to maintain historical data consistency.", tools: ["Azure Data Factory", "SQL Server", "Cosmos DB", "Docker"] },
  { title: "Predicting Flight Delays with Machine Learning", track: "software-ai", category: "Machine learning", text: "Built a flight delay prediction workflow using Python and scikit-learn, comparing Random Forest and Decision Tree models. Evaluated predictive performance using RMSE and MAE to assess model accuracy and compare algorithm effectiveness.", tools: ["Python", "scikit-learn", "Random Forest", "Decision Tree"], github: "https://github.com/Aaditee117/Flight_Delay_Predictor" },
  { title: "Potato Disease Classification using CNN", track: "software-ai", category: "Computer vision · ML", text: "Developed a CNN-based image classification solution to identify potato leaf diseases. Integrated TensorFlow/Keras model inference with a FastAPI backend and React interfaces, exploring deployment through TensorFlow Serving and TensorFlow Lite.", tools: ["TensorFlow/Keras", "OpenCV", "Python"], github: "https://github.com/Aaditee117/Potato-Disease-Classifier-Using-CNN" },
  { title: "Sales Data Analysis and Visualization", track: "data-analytics", category: "Analytics", text: "Performed exploratory sales analysis using SQL, Pandas, and NumPy to uncover performance patterns and business trends. Developed Power BI dashboards to visualize key metrics, compare sales performance, and support data-driven reporting.", tools: ["Python", "SQL", "Pandas", "Power BI"] },
  { title: "Financial Data Analysis and Forecasting", track: "data-analytics", category: "Analytics", text: "Applied ARIMA-based time-series forecasting to historical financial data to examine revenue patterns and predict future trends. Used Python, Pandas, and Matplotlib for data preparation, statistical analysis, and financial visualization.", tools: ["Python", "Pandas", "Matplotlib", "ARIMA"] },
  { title: "E-commerce Product Performance Analysis", track: "data-analytics", category: "Analytics", text: "Analyzed e-commerce sales, product reviews, and customer sentiment using MySQL and Excel. Developed Power BI visualizations to examine product-level performance, customer feedback, and sales trends.", tools: ["MySQL", "Excel", "Power BI", "Sentiment analysis"] }
];

export const skillGroups = {
  Programming: ["Python", "SQL", "C++", "HTML", "CSS"],
  "Software Engineering": ["React", "TypeScript", "C# / .NET", "REST APIs", "OOP", "Data Structures & Algorithms", "Git / GitHub", "Docker", "CI/CD", "Django", "Agile"],
  "Data Engineering": ["Microsoft Fabric", "Databricks", "PySpark", "Azure Data Factory", "Delta Lake", "ETL / ELT", "Data Modeling", "Data Warehousing", "Data Quality", "Lakehouse Architecture"],
  "Cloud & Databases": ["Microsoft Azure", "ADLS Gen2", "Azure Blob Storage", "Azure SQL", "SQL Server", "MySQL", "Cosmos DB"],
  "Analytics & BI": ["Power BI", "DAX", "Excel", "Pandas", "NumPy", "Matplotlib"],
  "AI & Machine Learning": ["Azure OpenAI", "Generative AI & LLMs", "RAG", "LangChain", "Vector Databases", "NLP", "scikit-learn", "Random Forest", "Decision Trees", "TensorFlow / Keras", "OpenCV"]
};

export const certifications = [
  ["Data & Cloud", "Fabric Data Engineer Associate DP-700", "Microsoft", "Jun 2026"],
  ["AI & ML", "Databricks Certified Generative AI Engineer Associate", "Databricks", "Oct 2026"],
  ["Data & Cloud", "Fabric Analytics Engineer Associate DP-600", "Microsoft", "Aug 2026", "ID 483876460ABB4012"],
  ["Data & Cloud", "Azure Fundamentals AZ-900", "Microsoft", "Apr 2026"],
  ["Data & Cloud", "SQL: A Practical Introduction for Querying Databases", "IBM", "Jun 2025"],
  ["Data & Cloud", "Cloud Computing — Elite Silver Certification", "NPTEL"],
  ["Programming", "Python for Everybody Specialization", "University of Michigan"],
  ["Programming", "Django for Everybody Specialization", "University of Michigan", "Mar 2025"],
  ["Programming", "Algorithmic Toolbox", "UC San Diego", "Jun 2025"]
].map(([category, title, issuer, date, id]) => ({ category, title, issuer, date, id }));
