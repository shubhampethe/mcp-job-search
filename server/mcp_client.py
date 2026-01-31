# Use server from examples/servers/streamable-http-stateless/

from mcp import ClientSession
from mcp.client.streamable_http import streamablehttp_client

from langgraph.prebuilt import create_react_agent  
from langchain_mcp_adapters.tools import load_mcp_tools
from langchain_groq import ChatGroq

import asyncio
import os
from dotenv import load_dotenv
load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
os.environ["GROQ_API_KEY"] = GROQ_API_KEY
llm = ChatGroq(
    api_key=GROQ_API_KEY, model_name="llama-3.1-8b-instant",temperature=0.5, max_tokens=500
)
async def run_agent():
    
    async with streamablehttp_client("http://localhost:8000/mcp") as (read, write, _):
        async with ClientSession(read, write) as session:
            # Initialize the connection
            await session.initialize()

            # Get tools
            tools = await load_mcp_tools(session)
            
            # Print available tools for debugging
            print("Available tools:")
            for tool in tools:
                print(f"  - {tool.name}: {tool.description}")
            
            agent = create_react_agent(llm, tools)
            
            # Provide a clear instruction
            message = "Find job postings for Gen AI, Agents,MCP servers,langchain, and RAG skills in India. Fetch 50 jobs from Naukri."
            print(f"\nSending message: {message}\n")
            
            response = await agent.ainvoke({"messages": message})
            print("\nAgent response:")
            print(response)

if __name__ == "__main__":
    asyncio.run(run_agent())