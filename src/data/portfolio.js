export const profile = {
  name: "Aaditee Agrawal", role: "Software & Data Engineer", location: "Gurugram, Haryana",
  email: "aadiagrawal69@gmail.com", github: "https://github.com/Aaditee117",
  linkedin: "https://www.linkedin.com/in/aaditee-agrawal-345a4a25a/", leetcode: "https://leetcode.com/u/Aditee_agrawal/"
};

export const projects = [
  { title: "OptiStudio — AI-Powered Presales Platform", track: "software", category: "Software engineering · AI", featured: true, text: "An AI-enabled platform for the presales-to-delivery project lifecycle, with a React and TypeScript frontend, .NET backend, and SQL Server database.", tools: [".NET 10", "React", "TypeScript", "SQL Server"], github: "https://github.com/Aaditee117/artifact-generator-agent" },
  { title: "MailMint — Local Job Application Assistant", track: "software", category: "Software engineering · AI", featured: true, text: "A local Python assistant that tailors resumes to job postings, tracks applications, and supports personalized referral emails with review and confirmation before sending.", tools: ["Python", "Automation", "LaTeX", "Excel"], github: "https://github.com/Aaditee117/Mailmint", private: true },
  { title: "Medallion Lakehouse & BI Reporting Pipeline", track: "data", category: "Data engineering", date: "Apr – Jun 2026", featured: true, text: "Bronze-Silver-Gold lakehouse in Microsoft Fabric; PySpark notebooks turn raw ADLS data into curated Delta tables; star schema in Gold; Power BI sales dashboards; scheduling with Azure Data Factory.", tools: ["Microsoft Fabric", "PySpark", "Delta Lake", "Power BI"], github: "https://github.com/Aaditee117/medallion-lakehouse" },
  { title: "Data Pipeline using Microsoft Fabric & PySpark", track: "data", category: "Data engineering", date: "Jun – Jul 2026", text: "End-to-end batch pipeline with ADLS; Delta Lake and partitioning for storage and query performance.", tools: ["Microsoft Fabric", "PySpark", "ADLS", "Delta Lake"], github: "https://github.com/Aaditee117/lego-data-engineering-project-" },
  { title: "Incremental CDC Data Ingestion Pipeline", track: "data", category: "Data engineering", date: "Feb – Apr 2026", text: "Azure Data Factory + SQL Server CDC to sync only changed records; SCD Type 2 in PySpark; semi-structured data in Cosmos DB; Docker; schema and data validation.", tools: ["Azure Data Factory", "SQL Server", "Cosmos DB", "Docker"] },
  { title: "Predicting Flight Delays with Machine Learning", track: "data", category: "Machine learning", text: "Compared Random Forest and Decision Tree models for flight-delay prediction using Python and scikit-learn, with model performance evaluated using RMSE and MAE.", tools: ["Python", "scikit-learn", "Random Forest", "Decision Tree"], github: "https://github.com/Aaditee117/Flight_Delay_Predictor" },
  { title: "Potato Disease Classification using CNN", track: "data", category: "Computer vision · ML", text: "Built a convolutional neural network for potato disease classification using TensorFlow/Keras and OpenCV.", tools: ["TensorFlow/Keras", "OpenCV", "Python"], github: "https://github.com/Aaditee117/Potato-Disease-Classifier-Using-CNN" },
  { title: "Sales Data Analysis and Visualization", track: "data", category: "Analytics", text: "Analyzed sales data with SQL, Pandas, and NumPy, then built Power BI dashboards to surface performance trends and streamline reporting.", tools: ["Python", "SQL", "Pandas", "Power BI"] },
  { title: "Financial Data Analysis and Forecasting", track: "data", category: "Analytics", text: "Used ARIMA time-series forecasting and financial analysis to study revenue trends and identify cost-saving opportunities.", tools: ["Python", "Pandas", "Matplotlib", "ARIMA"] },
  { title: "E-commerce Product Performance Analysis", track: "data", category: "Analytics", text: "Analyzed product sales, reviews, and sentiment using MySQL, Excel, and Power BI to identify e-commerce performance trends.", tools: ["MySQL", "Excel", "Power BI", "Sentiment analysis"] }
];

export const skillGroups = {
  Programming: ["Python", "SQL", "C++", "HTML", "CSS"],
  "Software Engineering": ["React", "TypeScript", "REST APIs", "Object-Oriented Programming", "Data Structures & Algorithms", "Git/GitHub", "Docker", "CI/CD Fundamentals", "Agile", "Django"],
  "Data Engineering": ["Microsoft Fabric", "Azure Data Factory", "PySpark", "Delta Lake", "ETL/ELT", "Data Modeling", "Data Warehousing", "Data Quality & Validation", "Data Lakehouse Architecture", "Databricks"],
  "Cloud & Databases": ["Microsoft Azure", "ADLS Gen2", "Azure Blob Storage", "Cosmos DB", "SQL Server", "MySQL"],
  "Analytics & AI": ["Power BI", "DAX", "Matplotlib", "Pandas", "NumPy", "Excel", "Azure OpenAI", "Generative AI & LLMs", "RAG", "LangChain", "scikit-learn", "Random Forest", "Decision Trees", "TensorFlow/Keras", "OpenCV", "NLP", "Vector Databases"]
};

export const certifications = [
  ["Data & Cloud", "Fabric Data Engineer Associate DP-700", "Microsoft", "Jun 2026"],
  ["Data & Cloud", "Fabric Analytics Engineer Associate DP-600", "Microsoft", "Aug 2026", "ID 483876460ABB4012"],
  ["Data & Cloud", "Azure Fundamentals AZ-900", "Microsoft", "Apr 2026"],
  ["Data & Cloud", "SQL: A Practical Introduction for Querying Databases", "IBM", "Jun 2025"],
  ["AI & ML", "Databricks Certified Generative AI Engineer Associate", "Databricks", "Oct 2026"],
  ["Programming", "Java Full Stack Specialization", "Coursera"],
  ["Programming", "Django for Everybody Specialization", "University of Michigan", "Mar 2025"],
  ["Programming", "Algorithmic Toolbox", "UC San Diego", "Jun 2025"]
].map(([category, title, issuer, date, id]) => ({ category, title, issuer, date, id }));
