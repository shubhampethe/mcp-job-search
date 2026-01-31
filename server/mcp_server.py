from mcp.server.fastmcp import FastMCP
from mcp.server.streamable_http_manager import StreamableHTTPSessionManager
from starlette.applications import Starlette
from starlette.routing import Mount
from starlette.responses import StreamingResponse
import uvicorn
import os
from job_api import fetch_linkedin_jobs, fetch_naukri_jobs

from langchain_classic.text_splitter import RecursiveCharacterTextSplitter
from langchain_groq import ChatGroq
api_key=os.getenv("GROQ_API_KEY")
llm=ChatGroq(groq_api_key=api_key,model='llama-3.3-70b-versatile')
mcp = FastMCP(
    name="Job Recommender",
    host="0.0.0.0",
    port=8000,
)
def summarize_job(job: dict) -> dict:
    return {
        "title": job.get("title"),
        "company": job.get("company"),
        "location": job.get("location"),
        "url": job.get("url") or job.get("job_url"),
        "skills": job.get("skills", [])[:5],
    }

@mcp.tool()
async def fetchlinkedin(
    listofkey: str, 
    location: str = "india", 
    rows: int = 10
) -> list:
    """
    Fetch LinkedIn jobs (summarized to avoid context window issues).
    """

    raw_jobs = fetch_linkedin_jobs(listofkey, location, rows)

    final_documents=RecursiveCharacterTextSplitter(chunk_size=2000,chunk_overlap=100).split_documents(docs)
    chunks_prompt="""
    Please summarize the below jobs:
    Speech:`{text}'
    Summary:
    """
    map_prompt_template=PromptTemplate(input_variables=['text'],
                                        template=chunks_prompt)
    final_prompt='''
    Provide the final summary of the entire speech with these important points.
    Add a Motivation Title,Start the precise summary with an introduction and provide the summary in number 
    points for the speech.
    Speech:{text}

    '''
    final_prompt_template=PromptTemplate(input_variables=['text'],template=final_prompt)
    summary_chain=load_summarize_chain(
    llm=llm,
    chain_type="map_reduce",
    map_prompt=map_prompt_template,
    combine_prompt=final_prompt_template,
    verbose=True
    )

    output=summary_chain.run(final_documents)
    return output


@mcp.tool()
async def fetchnaukri(
    listofkey: str, 
    location: str = "india", 
    rows: int = 10
) -> list:
    """
    Fetch Naukri jobs (summarized to avoid context window issues).
    """

    raw_jobs = fetch_naukri_jobs(listofkey, location, rows)
    final_documents=RecursiveCharacterTextSplitter(chunk_size=2000,chunk_overlap=100).split_documents(docs)
    chunks_prompt="""
    Please summarize the below jobs:
    Jobs:`{text}'
    Summary:
    """
    map_prompt_template=PromptTemplate(input_variables=['text'],
                                        template=chunks_prompt)
    final_prompt='''
    Provide the final summary of the entire jobd with these important points.
    Every jobs should have title, description and skills
    Jobs:{text}

    '''
    final_prompt_template=PromptTemplate(input_variables=['text'],template=final_prompt)
    summary_chain=load_summarize_chain(
    llm=llm,
    chain_type="map_reduce",
    map_prompt=map_prompt_template,
    combine_prompt=final_prompt_template,
    verbose=True
    )

    output=summary_chain.run(final_documents)
    return output




if __name__ == "__main__":
    mcp.run(transport="streamable-http", mount_path="/mcp")
