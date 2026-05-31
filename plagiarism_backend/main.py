from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
SOURCE_DOCUMENT = "react is a powerful Javascript library used to build modern user interfaces using reusable components"

def clean_and_tokenize(text: str):
    lowered_text = text.lower()

    for punctuation in [".", ",", "!", "?", ";", ":"]:
        lowered_text = lowered_text.replace(punctuation, "")

    tokens = lowered_text.split()
    return tokens

def generate_ngrams(tokens: list, n: int):
    ngrams_set = set()
    for i in range(len(tokens) - n + 1):
        ngram = tuple(tokens[i: i + n])
        ngrams_set.add(ngram)

    return ngrams_set

@app.get("/")
def home():
    return {"message":"plagiarism Backend is here!"}

@app.post("/check-text")
def check_text(data: dict):
    user_text = data.get("text", "")

    if not user_text:
        return {"status": "error", "message": "No text provided"}
    
    user_tokens = clean_and_tokenize(user_text)
    source_tokens = clean_and_tokenize(SOURCE_DOCUMENT)

    user_ngrams = generate_ngrams(user_tokens,  n = 3)
    source_ngrams = generate_ngrams(source_tokens, n = 3)

    if not user_ngrams:
        return {"status": "success", "plagiarism_score": 0.0, "matches":[]}
    
    matching_ngrams = user_ngrams.intersection(source_ngrams)

    plagiarism_score = len(matching_ngrams) / len(user_ngrams) * 100

    readable_matches = [" ".join(item) for item in matching_ngrams]
    character_count = len(user_text)

    return {
        "status": "success",
        "plagiarism_score": round(plagiarism_score, 2),
        "matches_found": readable_matches,
        "total_user_sequences": len(user_ngrams),
        "total_matching_sequences": len(matching_ngrams),
    }