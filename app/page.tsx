"use client";

import { useEffect, useState } from "react";
import liff from "@line/liff";

export default function Home() {
    const [name, setName] = useState("読み込み中...");

    useEffect(() => {
        const init = async () => {
            try {
                await liff.init({
                    liffId: "2012469942-7MrefMzo"
                });

                if (!liff.isLoggedIn()) {
                    liff.login();
                    return;
                }

                const profile = await liff.getProfile();

                setName(profile.displayName);

            } catch (err) {
                console.error(err);

                if (err instanceof Error) {
                    setName(err.message);
                } else {
                    setName("不明なエラー");
                }
            }
        };

        init();
    }, []);

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold">
                12球団ドラフト会議
            </h1>

            <p className="mt-4">
                参加者: {name}
            </p>
        </main>
    );
}