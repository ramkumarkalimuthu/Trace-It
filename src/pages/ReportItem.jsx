import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";

function ReportItem() {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      type: "Lost",
      date: "2026-12-20"
    }
  });
  const [selectedType, setSelectedType] = useState("Lost");
  const { dispatch } = useReports();
  const { user } = useAuth();
  const navigate = useNavigate();

  function readImage(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        resolve("");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        reject(new Error("Please choose an image smaller than 2 MB."));
        return;
      }

      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Unable to read the selected image."));
      reader.readAsDataURL(file);
    });
  }

  async function onSubmit(data) {
    let image = "";

    try {
      image = await readImage(data.image?.[0]);
    } catch (error) {
      alert(error.message);
      return;
    }

    const reportData = { ...data };
    delete reportData.image;
    const newReport = {
      ...reportData,
      id: Date.now().toString(),
      ownerUsername: user.username,
      reportedBy: user.name || user.username,
      resolved: false,
      date: data.date
        ? new Date(`${data.date}T00:00:00`).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })
        : "20 Dec 2026",
      image,
      claims: []
    };

    dispatch({
      type: "ADD_REPORT",
      payload: newReport
    });

    reset();
    navigate("/my-reports");
  }

  return (
    <main className="report-container">
      <h1>Report an item</h1>
      <p className="report-intro">Give as much detail as you can — it helps the right person find it.</p>

      <form className="report-form" onSubmit={handleSubmit(onSubmit)}>
        <fieldset>
          <legend>What are you reporting?</legend>
          <div className="report-type-grid">
            <label className={selectedType === "Lost" ? "selected lost-option" : ""}>
              <input
                type="radio"
                value="Lost"
                {...register("type", { required: true })}
                onChange={(e) => setSelectedType(e.target.value)}
              />
              <span aria-hidden="true">😕</span> I lost something
            </label>
            <label className={selectedType === "Found" ? "selected found-option" : ""}>
              <input
                type="radio"
                value="Found"
                {...register("type", { required: true })}
                onChange={(e) => setSelectedType(e.target.value)}
              />
              <span aria-hidden="true">👐</span> I found something
            </label>
          </div>
        </fieldset>

        <label className="report-field">
          <span>Item name</span>
          <input
            placeholder="e.g. Black leather wallet"
            {...register("title", { required: true })}
          />
        </label>

        <div className="report-two-columns">
          <label className="report-field">
            <span>Category</span>
            <select {...register("category", { required: true })} defaultValue="">
              <option value="" disabled>Select category</option>
              <option>Accessories</option>
              <option>Bags</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Documents</option>
              <option>Keys</option>
              <option>Other</option>
            </select>
          </label>
          <label className="report-field">
            <span>{selectedType === "Found" ? "Date found" : "Date lost"}</span>
            <input type="date" {...register("date", { required: true })} />
          </label>
        </div>

        <label className="report-field">
          <span>Location</span>
          <input
            placeholder={selectedType === "Found" ? "Where did you find it?" : "Where did you lose it?"}
            {...register("location", { required: true })}
          />
        </label>

        <label className="report-field">
          <span>Description</span>
          <textarea
            placeholder="Colour, brand, distinguishing marks, contents..."
            {...register("description", { required: true })}
          />
        </label>

        <div className="report-field">
          <span>Item image (optional)</span>
          <input
            className="report-file"
            type="file"
            accept="image/*"
            {...register("image")}
          />
        </div>

        {selectedType === "Lost" ? (
          <p className="privacy-tip">Tip: don't reveal every detail (e.g. serial numbers) — it lets you verify the real owner when claims arrive.</p>
        ) : (
          <p className="privacy-tip">Tip: don't reveal every detail — it lets you verify the real owner when claims arrive.</p>
        )}

        <button className="submit-report" type="submit">Submit report</button>
      </form>
    </main>
  );
}

export default ReportItem;