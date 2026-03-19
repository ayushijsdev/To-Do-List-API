import React from "react";

export default function ModalBox({
  inputText,
  setInputText,
  onCancel,
  onUpdate,
}) {
  return (
    <div className="modal">
      <div className="modal-box">
        <h3>EDIT TODO</h3>

        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="modal-actions">
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onUpdate}>Update</button>
        </div>
      </div>
    </div>
  );
}