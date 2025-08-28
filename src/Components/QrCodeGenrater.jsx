import { useState } from "react"

export const QrCodeGenrater = () => {
    const [img, setImg] = useState("");
    const [load, setLoading] = useState(false);
    const [link, setLink] = useState("https://www.cricbuzz.com/");
    const [imgSize, setImgSize] = useState("150");

    async function GenrateQrCode() {
        // setImg("3.jpg");
        try {
            setLoading(true);
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${imgSize}x${imgSize}&data=${encodeURIComponent(link)}`;
            setImg(url);
        } catch (error) {
            console.log("Error" + error);
        }
        finally {
            setLoading(false)
        }
    }
    function DownloadQrCode() {
        fetch(img).then((response) => response.blob()).then((blob) => {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = "Qrcode.png";
            document.body.appendChild(link);
            link.click();
            //   document.body.removeChild(link);
        })
    }
    return (
        <>
            <div className="app-container">
                <h1>QR Genrater</h1>
                {load && <h3>Please Wait.....</h3>}
                {img && <img src={img} alt="Qr-code" />}
                <div>

                    {/* Genrate QrCode */}
                    <label htmlFor="qrcode" className="labelQrcode">Data For QR Code:</label>
                    <input type="text" name="" value={link} id="qrcode" placeholder="Enter the Qrcode" onChange={(el) => {
                        setLink(el.target.value)
                    }} />
                    {/* Donwload Qrcode */}
                    <label htmlFor="imgqrcode" className="imgQrcode">Img Size (e.g., 150):</label>
                    <input type="text" name="" value={imgSize} id="imgqrcode" placeholder="Enter the imgsize" onChange={(el) => { setImgSize(el.target.value) }} />


                    <button onClick={GenrateQrCode} disabled={load}>Genrate QR Code</button>
                    <button onClick={DownloadQrCode}>Download Qr Code</button>
                </div>
            </div>
        </>
    )
}
