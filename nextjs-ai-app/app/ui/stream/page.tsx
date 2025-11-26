"use client";       // This is a client component that we make use of react state and handle interactivity

import { useCompletion } from "@ai-sdk/react";  // hook to handle AI completions

export default function StreamPage() {

    const { 
        input, 
        handleInputChange, 
        handleSubmit, 
        completion, 
        isLoading, 
        error, 
        setInput, 
        stop
    } = useCompletion({
        api: "/api/stream",    // API endpoint for streaming
    })
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 py-12">
            <div className="w-full max-w-2xl mx-4">
                <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden">
                    <div className="p-6">
                        {error && <div className="text-red-600 dark:text-red-400 mb-4">{error.message}</div>}
                        {isLoading && !completion && <div className="text-zinc-600 dark:text-zinc-300 mb-2">Loading...</div>}

                        <div className="min-h-[40vh] max-h-[60vh] overflow-auto p-4 bg-gray-50 dark:bg-zinc-900 rounded-md border border-gray-100 dark:border-zinc-700">
                            {completion ? (
                                <div className="whitespace-pre-wrap text-zinc-900 dark:text-zinc-100">{completion}</div>
                            ) : (
                                <div className="text-zinc-500 dark:text-zinc-400"> </div>
                            )}
                        </div>
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            setInput("");
                            handleSubmit(e);
                        }}
                        className="p-4 bg-white dark:bg-zinc-800 border-t border-gray-100 dark:border-zinc-700"
                    >
                        <div className="flex gap-3 items-end">
                            <input
                                className="flex-1 dark:bg-zinc-900 p-3 border border-gray-200 dark:border-zinc-700 rounded-md shadow-sm placeholder-zinc-400 text-zinc-900 dark:text-zinc-100"
                                placeholder="Ask me anything..."
                                value={input}
                                onChange={handleInputChange}
                            />

                            {isLoading ? (
                                <button
                                    onClick={stop}
                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
                                >
                                    Stop
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={isLoading}
                                >
                                    Send
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}