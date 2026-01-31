from apify_client import ApifyClient
import os 
from dotenv import load_dotenv
load_dotenv()

apify_client = ApifyClient(os.getenv("APIFY_API_TOKEN"))

# Fetch LinkedIn jobs based on search query and location
# def fetch_linkedin_jobs(search_query, location = "india", rows=10):
#     run_input = {
#         "urls": ["https://www.linkedin.com/jobs/search/?position=1&pageNum=0"],
#         "scrapeCompany": True,
#         "count": 100,
#     }

#     # Run the Actor and wait for it to finish
#     run = apify_client.actor("hKByXkMQaC5Qt9UMN").call(run_input=run_input)

#     jobs = list(apify_client.dataset(run["defaultDatasetId"]).iterate_items())
#     return jobs


# # Fetch Naukri jobs based on search query and location
# def fetch_naukri_jobs(search_query, location = "india", rows=10):
#     # TODO: Replace with correct Naukri actor ID from Apify
#     # The LinkedIn actor "hKByXkMQaC5Qt9UMN" doesn't work for Naukri
#     # You need to find the correct Naukri scraper from https://apify.com/store
#     run_input = { "startUrls": [{ "url": "https://www.naukri.com/data-jobs?k=data&jobAge=10" }] }

# # Run the Actor and wait for it to finish
#     run = apify_client.actor("cclAstR1Dj3h3gzcG").call(run_input=run_input)

#     jobs = list(apify_client.dataset(run["defaultDatasetId"]).iterate_items())
#     return jobs
    
#     # Uncomment and fix when you have the correct actor ID:
#     # run_input = {
#     #     "keyword": search_query,
#     #     "location": location,
#     #     "maxJobs": rows,
#     # }
#     # run = apify_client.actor("CORRECT_NAUKRI_ACTOR_ID").call(run_input=run_input)
#     # jobs = list(apify_client.dataset(run["defaultDatasetId"]).iterate_items())
#     # return jobs
 
def fetch_linkedin_jobs(search_query, location = "india", rows=5):
    run_input = {
    "title": "",
    "location": "India",
    "publishedAt": "",
    "rows": 50,
    "workType": None,
    "contractType": None,
    "experienceLevel": None,
    "proxy": {
        "useApifyProxy": True,
        "apifyProxyGroups": ["RESIDENTIAL"],
    },
}

# Run the Actor and wait for it to finish
    run = apify_client.actor("BHzefUZlZRKWxkTck").call(run_input=run_input)
    jobs = list(apify_client.dataset(run["defaultDatasetId"]).iterate_items())
    return jobs


# Fetch Naukri jobs based on search query and location
def fetch_naukri_jobs(search_query, location = "india", rows=50):
    run_input = {
        "keyword": search_query,
        "maxJobs": 50,
        "freshness": "all",
        "sortBy": "relevance",
        "experience": "all",
    }
    run = apify_client.actor("alpcnRV9YI9lYVPWk").call(run_input=run_input)
    jobs = list(apify_client.dataset(run["defaultDatasetId"]).iterate_items())
    return jobs
