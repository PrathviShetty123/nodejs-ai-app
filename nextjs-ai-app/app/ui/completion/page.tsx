"use client";       // This is a client component that we make use of react state and handle interactivity 

import { useState } from "react";
import { set } from "zod";

export default function CompletionPage() {

    const [prompt, setPrompt] = useState("");       // user input 
    const [completion, setCompletion] = useState("");   // AI response
    const [isLoading, setIsLoading] = useState(false);  // loading flag
    const [error, setError] = useState<string | null>(null); // error state

    const complete = async (e: React.FormEvent) => {
        e.preventDefault();   // prevent default form submission behavior

        setIsLoading(true);   // set loading to true while waiting for response
        setPrompt("");      // clear input field

        try{    // make API call to our backend
            const response = await fetch("/api/completion", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({ prompt })
            })

            const data = await response.json();

            if(!response.ok){       // handle errors
                throw new Error(data.error || "Something went wrong");
            }
            setCompletion(data.text);   // set the AI response
        }
        catch(error){
            console.log("Error fetching completion:", error);
            // console.error(error);
            
            setError(      
                error instanceof Error 
                    ? error.message 
                    : "Something went wrong. Please try again"
            );
        }
        finally{
            setIsLoading(false);  // reset loading flag
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 py-12">
            <div className="w-full max-w-2xl mx-4">
                <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden">
                    <div className="p-6">
                        {/* Display area for the completion page */}
                        {error && <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>}

                        {isLoading ? (
                            <div className="text-zinc-600 dark:text-zinc-300 mb-2">Loading...</div>
                        ) : completion ? (
                            <div className="whitespace-pre-wrap text-zinc-900 dark:text-zinc-100">{completion}</div>
                        ) : null}
                    </div>

                    <form
                        onSubmit={complete}
                        className="p-4 bg-white dark:bg-zinc-800 border-t border-gray-100 dark:border-zinc-700"
                    >
                        <div className="flex gap-3 items-center">
                            <input
                                className="flex-1 dark:bg-zinc-900 p-3 border border-gray-200 dark:border-zinc-700 rounded-md shadow-sm placeholder-zinc-400 text-zinc-900 dark:text-zinc-100"
                                placeholder="How can I help you?"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}