
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Brush,
  Eraser,
  Undo2,
  Redo2,
  Download,
  Trash2,
  Palette,
  Minus,
  Plus,
  Pencil,
} from "lucide-react";

import "./src/DrawingStudio.css";

const COLORS = [
  "#51402f",
  "#8c5d42",
  "#bd8255",
  "#e1aa72",
  "#e9c99e",
  "#f2e4ca",
  "#a9a17c",
  "#7d8b73",
  "#849ca0",
  "#8b7892",
  "#c17e78",
  "#d5a5a0",
  "#ffffff",
  "#d7d1c6",
  "#77716a",
  "#252321",
];

export default function DrawingStudio({ onBack }) {
  const canvasRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);

  const [tool, setTool] = useState("brush");
  const [color, setColor] = useState("#51402f");
  const [size, setSize] = useState(5);
  const [, setHistoryVersion] = useState(0);

  const saveHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const snapshot = canvas.toDataURL();

    historyRef.current = historyRef.current.slice(
      0,
      historyIndexRef.current + 1
    );

    historyRef.current.push(snapshot);

    if (historyRef.current.length > 30) {
      historyRef.current.shift();
    }

    historyIndexRef.current = historyRef.current.length - 1;
    setHistoryVersion((v) => v + 1);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    saveHistory();
  }, []);

  const restoreHistory = (index) => {
    const canvas = canvasRef.current;
    const snapshot = historyRef.current[index];

    if (!canvas || !snapshot) return;

    const image = new Image();

    image.onload = () => {
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0);
    };

    image.src = snapshot;

    historyIndexRef.current = index;
    setHistoryVersion((v) => v + 1);
  };

  const undo = () => {
    if (historyIndexRef.current > 0) {
      restoreHistory(historyIndexRef.current - 1);
    }
  };

  const redo = () => {
    if (
      historyIndexRef.current <
      historyRef.current.length - 1
    ) {
      restoreHistory(historyIndexRef.current + 1);
    }
  };

  const getPoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x:
        (event.clientX - rect.left) *
        (canvas.width / rect.width),
      y:
        (event.clientY - rect.top) *
        (canvas.height / rect.height),
    };
  };

  const startDrawing = (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const point = getPoint(event);

    drawingRef.current = true;
    lastPointRef.current = point;

    canvas.setPointerCapture(event.pointerId);

    ctx.beginPath();
    ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);

    ctx.fillStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.fill();
  };

  const draw = (event) => {
    if (!drawingRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const point = getPoint(event);
    const last = lastPointRef.current;

    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(point.x, point.y);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = size;

    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.stroke();

    lastPointRef.current = point;
  };

  const stopDrawing = () => {
    if (!drawingRef.current) return;

    drawingRef.current = false;
    lastPointRef.current = null;

    saveHistory();
  };

  const clearCanvas = () => {
    const confirmed = window.confirm(
      "Bà có chắc muốn xóa toàn bộ bản vẽ không?"
    );

    if (!confirmed) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    saveHistory();
  };

  const exportImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");

    link.download = "mo-nau-ban-ve.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
  };

  return (
    <div className="drawing-studio">
      <header className="drawing-header">
        <button className="draw-back" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>Trở về</span>
        </button>

        <div className="drawing-title">
          <span>BẢN VẼ MỚI</span>
          <strong>Untitled Artwork</strong>
        </div>

        <div className="drawing-actions">
          <button
            className="draw-icon-button"
            onClick={undo}
            disabled={historyIndexRef.current <= 0}
            title="Hoàn tác"
          >
            <Undo2 size={18} />
          </button>

          <button
            className="draw-icon-button"
            onClick={redo}
            disabled={
              historyIndexRef.current >=
              historyRef.current.length - 1
            }
            title="Làm lại"
          >
            <Redo2 size={18} />
          </button>

          <button
            className="export-button"
            onClick={exportImage}
          >
            <Download size={16} />
            Xuất PNG
          </button>
        </div>
      </header>

      <div className="drawing-body">
        <aside className="drawing-toolbar">
          <span className="tool-label">CÔNG CỤ</span>

          <button
            className={`tool-button ${
              tool === "brush" ? "selected" : ""
            }`}
            onClick={() => setTool("brush")}
            title="Bút vẽ"
          >
            <Brush size={20} />
          </button>

          <button
            className={`tool-button ${
              tool === "eraser" ? "selected" : ""
            }`}
            onClick={() => setTool("eraser")}
            title="Tẩy"
          >
            <Eraser size={20} />
          </button>

          <div className="toolbar-divider" />

          <button
            className="tool-button"
            onClick={clearCanvas}
            title="Xóa tất cả"
          >
            <Trash2 size={19} />
          </button>

          <div className="toolbar-bottom">
            <Pencil size={17} />
          </div>
        </aside>

        <section className="canvas-area">
          <div className="canvas-topline">
            <span>GIẤY VẼ · 1200 × 800 PX</span>

            <span>
              {tool === "brush"
                ? "BRUSH MODE"
                : "ERASER MODE"}
            </span>
          </div>

          <div className="canvas-wrapper">
            <canvas
              ref={canvasRef}
              width={1200}
              height={800}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
              onLostPointerCapture={stopDrawing}
            />
          </div>

          <div className="canvas-footer">
            <span>✳ MƠ NÂU DRAWING SPACE</span>
            <span>FREE YOUR IMAGINATION</span>
          </div>
        </section>

        <aside className="drawing-settings">
          <div className="settings-heading">
            <Palette size={18} />
            <strong>Thuộc tính cọ</strong>
          </div>

          <div className="setting-section">
            <span className="tool-label">CHẤT LIỆU</span>

            <div className="brush-type">
              <span className="brush-preview">
                {tool === "brush" ? (
                  <Brush size={17} />
                ) : (
                  <Eraser size={17} />
                )}
              </span>

              <span>
                {tool === "brush"
                  ? "Bút cơ bản"
                  : "Tẩy trắng"}
              </span>
            </div>

            <small>
              Những chất liệu cọ khác sẽ được bổ sung sau.
            </small>
          </div>

          <div className="setting-section">
            <div className="size-heading">
              <span className="tool-label">KÍCH THƯỚC</span>
              <strong>{size} px</strong>
            </div>

            <input
              type="range"
              min="1"
              max="50"
              value={size}
              onChange={(event) =>
                setSize(Number(event.target.value))
              }
            />

            <div className="size-presets">
              <button
                onClick={() =>
                  setSize(Math.max(1, size - 2))
                }
              >
                <Minus size={13} />
              </button>

              <span>Nét vẽ</span>

              <button
                onClick={() =>
                  setSize(Math.min(50, size + 2))
                }
              >
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="setting-section">
            <span className="tool-label">BẢNG MÀU</span>

            <div className="color-grid">
              {COLORS.map((item) => (
                <button
                  key={item}
                  className={`color-swatch ${
                    color === item ? "color-selected" : ""
                  }`}
                  style={{ backgroundColor: item }}
                  onClick={() => {
                    setColor(item);
                    setTool("brush");
                  }}
                  title={item}
                />
              ))}
            </div>

            <label className="custom-color">
              <span>Màu tùy chỉnh</span>

              <input
                type="color"
                value={color}
                onChange={(event) => {
                  setColor(event.target.value);
                  setTool("brush");
                }}
              />
            </label>
          </div>

          <div className="setting-tip">
            <span>✎</span>

            <p>
              Hãy thử kết hợp nhiều màu sắc để tạo nên
              thế giới của riêng bà.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
