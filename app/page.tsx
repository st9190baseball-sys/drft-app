"use client";

import { useEffect, useState } from "react";
import liff from "@line/liff";
import { db } from "../lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";


const teams = [
    "阪神",
    "巨人",
    "DeNA",
    "広島",
    "ヤクルト",
    "中日",
    "ソフトバンク",
    "日本ハム",
    "ロッテ",
    "楽天",
    "オリックス",
    "西武",
];


export default function Home() {
    const [name, setName] = useState("読み込み中...");
    const [playerName, setPlayerName] = useState("");
    const [selectedTeam, setSelectedTeam] = useState("");

    const selectTeam = async (team: string) => {
        // alert(`playerName=${playerName}`);
        const teamIds: Record<string, string> = {
            阪神: "hanshin",
            巨人: "giants",
            DeNA: "baystars",
            広島: "carp",
            ヤクルト: "swallows",
            中日: "dragons",
            ソフトバンク: "hawks",
            日本ハム: "fighters",
            ロッテ: "marines",
            楽天: "eagles",
            オリックス: "buffaloes",
            西武: "lions",
        };

        const teamId = teamIds[team];

        if (!teamId) return;

        const snap = await getDoc(
            doc(db, "rooms", "room001", "teams", "hanshin")
        );

        const data = snap.data();

        if (data?.owner) {
            alert("阪神は既に選択されています");
            return;
        }

        await updateDoc(
            doc(db, "rooms", "room001", "teams", teamId),
            {
                owner: playerName,
            }
        );

        // alert(`${team}を選択しました`);
        console.log("playerName=", playerName);
        console.log("team=", team);

        setSelectedTeam(team);
    };

    useEffect(() => {
        const init = async () => {
            try {
                await liff.init({
                    liffId: "2012469942-7MrefMzo",
                });

                if (!liff.isLoggedIn()) {
                    liff.login();
                    return;
                }

                // // 追加
                // await liff.logout();
                // liff.login();
                // return;

                const profile = await liff.getProfile();

                setName(profile.displayName);
                setPlayerName(profile.displayName);

                // setName("テストユーザー");
                // setPlayerName("テストユーザー");

                const snap = await getDoc(
                    doc(db, "rooms", "room001", "teams", "hanshin")
                );
                alert(JSON.stringify(snap.data()));
                // console.log("Firestore", snap.data());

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
        <main className="min-h-screen p-6">
            <h1 className="text-3xl font-bold mb-4">
                12球団ドラフト会議
            </h1>

            <p className="mb-6">
                参加者: {name}
            </p>

            <p className="mb-6">
                playerName: {playerName}
            </p>

            <h2 className="text-xl font-bold mb-3">
                担当球団を選択
            </h2>

            <div className="grid grid-cols-2 gap-3">
                {teams.map((team) => (
                    <button
                        key={team}
                        onClick={() => selectTeam(team)}
                        className={`rounded-lg p-3 text-white font-bold ${selectedTeam === team
                                ? "bg-blue-700"
                                : "bg-blue-500"
                            }`}
                    >
                        {team}
                    </button>
                ))}
            </div>

            {selectedTeam && (
                <div className="mt-6 rounded-lg border p-4">
                    <p className="font-bold">
                        選択球団: {selectedTeam}
                    </p>
                </div>
            )}
        </main>
    );
}