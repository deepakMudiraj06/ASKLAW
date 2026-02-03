import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")


def get_llm():

    llm = ChatOpenAI(
        openai_api_base="https://openrouter.ai/api/v1",
        openai_api_key=OPENROUTER_API_KEY,
        model_name="gpt-3.5-turbo"
    )

    return llm


def chat_with_llm(user_input: str):

    llm = get_llm()

    messages = [
        HumanMessage(content=user_input)
    ]

    response = llm.invoke(messages)

    return response.content
