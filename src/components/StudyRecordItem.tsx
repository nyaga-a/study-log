import { useState } from "react";
import type { StudyRecord } from "../types";
import { validate } from "../validate";

type Props = {
    record: StudyRecord,
    onUpdate: (id: string, content: string, minutes: number) => void,
    onDelete: (id: string) => void
}

export function StudyRecordItem({ record, onUpdate, onDelete }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(record.content);
    const [editMinutes, setEditMinutes] = useState(record.minutes);
    const [error, setError] = useState("");

    const handleEditSave = () => {
        setError("");
        const message = validate(editContent, editMinutes);
        if (message !== "") {
            setError(message);
            return;
        }
        onUpdate(record.id, editContent, editMinutes);
        setIsEditing(false);
    }

    const handleEditCancel = () => {
        setError("");
        setIsEditing(false);
        setEditContent(record.content);
        setEditMinutes(record.minutes);
    }

    const handleEditStart = () => {
        // 編集を始める。入力欄は今のrecordの値から始める
        // record.content が、後で変わっても、editContent は、自動では追いつかない
        // そのため、「編集を始める時に、今の値を入れ直す」処理が必要
        setEditContent(record.content);
        setEditMinutes(record.minutes);
        setIsEditing(true);
    }

    const handleDelete = () => {
        // 親に削除を頼む
        onDelete(record.id);
    }

    return (
        <li className="record-row">
            { isEditing ? (
                <>
                    <span className="cell-date">{record.date}</span>
                    <span className="cell-content"><input aria-label="内容編集" type="text" value={editContent} onChange={(e) => setEditContent(e.target.value)} /></span>
                    <span className="cell-minutes"><input aria-label="時間編集" type="number" value={editMinutes} onChange={(e) => setEditMinutes(Number(e.target.value))}/></span>
                    <span className="cell-category">{record.category}</span>
                    <span className="cell-action1"><button onClick={handleEditSave}>保存</button></span>
                    <span className="cell-action2"><button className="button-secondary" onClick={handleEditCancel}>キャンセル</button></span>
                    {error && <p className="record-error" role="alert">{error}</p>}
                </>
            ) : (
                <>
                    <span className="cell-date">{record.date}</span>
                    <span className="cell-content">{record.content}</span>
                    <span className="cell-minutes">{record.minutes}分</span>
                    <span className="cell-category">{record.category}</span>
                    <span className="cell-action1"><button onClick={handleEditStart}>編集</button></span>
                    <span className="cell-action2"><button className="button-danger" onClick={handleDelete}>削除</button></span>
                </>
            )}
        </li>
    )
}