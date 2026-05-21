import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "orders-db.json");

// Middleware to parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper to load tracking database
function loadDatabase() {
  const defaultOrders = [
    {
      id: "FPS-2026-1001",
      customerName: "Zeeshan Khan",
      phoneNumber: "03001234567",
      email: "zeeshan@example.com",
      address: "House 24B, Phase 5, DHA",
      city: "Karachi",
      productName: "FridgeStand Pro - Premium Adjustable Roller Stand",
      quantity: 1,
      totalPrice: 3499 + 250,
      message: "Please deliver in evening hours.",
      createdAt: "2026-05-19T14:30:00.000Z",
      shippingStatus: "processing",
      dispatchDate: "2026-05-22",
      estimatedDeliveryDate: "2026-05-24",
      stages: [
        { status: "confirmed", label: { en: "Order Confirmed", ur: "آرڈر کنفرم کر دیا گیا" }, description: { en: "Order received and verified by customer service.", ur: "آرڈر موصول ہو چکا ہے اور کسٹمر کیئر ڈیسک نے اس کی تصدیق کر دی ہے۔" }, isCompleted: true, timestamp: "2026-05-19 15:10" },
        { status: "processing", label: { en: "Processing", ur: "تیاری کا عمل جاری" }, description: { en: "Preparing the adjustable steel tubes and stabilizers.", ur: "ہم آپ کی پروڈکٹ کے پائپوں کو فریج کے باقاعدہ سائز کے مطابق ایڈجسٹ کر رہے ہیں۔" }, isCompleted: true, timestamp: "2026-05-20 10:15" },
        { status: "packed", label: { en: "Packed & Secure", ur: "آرڈر پیک کر دیا گیا ہے" }, description: { en: "Boxed with heavy bubble wrap and lock accessories.", ur: "کارنر گریپرز اور پائپوں کو مضبوط ڈبے میں ببل ریپ کے ساتھ پیک کر دیا گیا ہے۔" }, isCompleted: false },
        { status: "shipped", label: { en: "Shipped (In Transit)", ur: "روانہ کر دیا گیا (ان ٹرانزٹ)" }, description: { en: "Dispatched via Leopard Courier.", ur: "لیپرڈز یا ٹی سی ایس کوریئر کے ذریعے کیش آن ڈیلیوری رسید کے ساتھ روانہ کر دیا گیا ہے۔" }, isCompleted: false },
        { status: "out_for_delivery", label: { en: "Out for Delivery", ur: "ڈیلیوری رائیڈر کے پاس ہے" }, description: { en: "Rider is heading to your neighborhood.", ur: "کھپت آپ کے قریبی کوریئر برانچ تک پہنچ چکی ہے اور رائیڈر ڈیلیوری کے لیے نکل چکا ہے۔" }, isCompleted: false },
        { status: "delivered", label: { en: "Delivered", ur: "کسٹمر کو ڈیلیور ہو گیا" }, description: { en: "Cash on delivery received successfully.", ur: "پیکج کسٹمر کو دے کر رقم وصول کر لی گئی ہے۔ فریج سٹینڈ پرو منتخب کرنے کا بے حد شکریہ!" }, isCompleted: false }
      ]
    },
    {
      id: "FPS-2026-1002",
      customerName: "Sana Chaudhry",
      phoneNumber: "03219876543",
      email: "sana.chaudhry@gmail.com",
      address: "Flat 4, Ghalib Heights, Gulberg III",
      city: "Lahore",
      productName: "Universal Anti-Vibration Washing Machine & Stand",
      quantity: 1,
      totalPrice: 3999 + 250,
      createdAt: "2026-05-18T09:00:00.000Z",
      shippingStatus: "shipped",
      dispatchDate: "2026-05-20",
      estimatedDeliveryDate: "2026-05-22",
      stages: [
        { status: "confirmed", label: { en: "Order Confirmed", ur: "آرڈر کنفرم کر دیا گیا" }, description: { en: "Order received and verified by customer service.", ur: "آرڈر موصول ہو چکا ہے اور کسٹمر کیئر ڈیسک نے اس کی تصدیق کر دی ہے۔" }, isCompleted: true, timestamp: "2026-05-18 11:30" },
        { status: "processing", label: { en: "Processing", ur: "تیاری کا عمل جاری" }, description: { en: "Preparing the adjustable steel tubes and stabilizers.", ur: "ہم آپ کی پروڈکٹ کے پائپوں کو فریج کے باقاعدہ سائز کے مطابق ایڈجسٹ کر رہے ہیں۔" }, isCompleted: true, timestamp: "2026-05-18 16:15" },
        { status: "packed", label: { en: "Packed & Secure", ur: "آرڈر پیک کر دیا گیا ہے" }, description: { en: "Boxed with heavy bubble wrap and lock accessories.", ur: "کارنر گریپرز اور پائپوں کو مضبوط ڈبے میں ببل ریپ کے ساتھ پیک کر دیا گیا ہے۔" }, isCompleted: true, timestamp: "2026-05-19 14:00" },
        { status: "shipped", label: { en: "Shipped (In Transit)", ur: "روانہ کر دیا گیا (ان ٹرانزٹ)" }, description: { en: "Dispatched via TCS Courier. Tracking URL updated.", ur: "لیپرڈز یا ٹی سی ایس کوریئر کے ذریعے کیش آن ڈیلیوری رسید کے ساتھ روانہ کر دیا گیا ہے۔" }, isCompleted: true, timestamp: "2026-05-20 09:30" },
        { status: "out_for_delivery", label: { en: "Out for Delivery", ur: "ڈیلیوری رائیڈر کے پاس ہے" }, description: { en: "Rider is heading to your neighborhood.", ur: "کھپت آپ کے قریبی کوریئر برانچ تک پہنچ چکی ہے اور رائیڈر ڈیلیوری کے لیے نکل چکا ہے۔" }, isCompleted: false },
        { status: "delivered", label: { en: "Delivered", ur: "کسٹمر کو ڈیلیور ہو گیا" }, description: { en: "Cash on delivery received successfully.", ur: "پیکج کسٹمر کو دے کر رقم وصول کر لی گئی ہے۔ فریج سٹینڈ پرو منتخب کرنے کا بے حد شکریہ!" }, isCompleted: false }
      ]
    },
    {
      id: "FPS-2026-1003",
      customerName: "Muhammad Noman Khan",
      phoneNumber: "03334824822",
      email: "muhammadnomankhan482@gmail.com",
      address: "House 12, Street 7, G-11/2",
      city: "Islamabad",
      productName: "FridgeStand Pro - Super-Load Heavy Duty Multi-functional Base",
      quantity: 2,
      totalPrice: (4499 * 2) + 0, // Free shipping for premium quantity!
      createdAt: "2026-05-17T08:00:00.000Z",
      shippingStatus: "delivered",
      dispatchDate: "2026-05-18",
      estimatedDeliveryDate: "2026-05-20",
      stages: [
        { status: "confirmed", label: { en: "Order Confirmed", ur: "آرڈر کنفرم کر دیا گیا" }, description: { en: "Order received and verified by customer service.", ur: "آرڈر موصول ہو چکا ہے اور کسٹمر کیئر ڈیسک نے اس کی تصدیق کر دی ہے۔" }, isCompleted: true, timestamp: "2026-05-17 09:00" },
        { status: "processing", label: { en: "Processing", ur: "تیاری کا عمل جاری" }, description: { en: "Preparing the adjustable steel tubes and stabilizers.", ur: "ہم آپ کی پروڈکٹ کے پائپوں کو فریج کے باقاعدہ سائز کے مطابق ایڈجسٹ کر رہے ہیں۔" }, isCompleted: true, timestamp: "2026-05-17 12:45" },
        { status: "packed", label: { en: "Packed & Secure", ur: "آرڈر پیک کر دیا گیا ہے" }, description: { en: "Boxed with heavy bubble wrap and lock accessories.", ur: "کارنر گریپرز اور پائپوں کو مضبوط ڈبے میں ببل ریپ کے ساتھ پیک کر دیا گیا ہے۔" }, isCompleted: true, timestamp: "2026-05-17 17:30" },
        { status: "shipped", label: { en: "Shipped (In Transit)", ur: "روانہ کر دیا گیا (ان ٹرانزٹ)" }, description: { en: "Dispatched via Leopard Courier.", ur: "لیپرڈز یا ٹی سی ایس کوریئر کے ذریعے کیش آن ڈیلیوری رسید کے ساتھ روانہ کر دیا گیا ہے۔" }, isCompleted: true, timestamp: "2026-05-18 10:00" },
        { status: "out_for_delivery", label: { en: "Out for Delivery", ur: "ڈیلیوری رائیڈر کے پاس ہے" }, description: { en: "Rider is heading to your neighborhood.", ur: "کھپت آپ کے قریبی کوریئر برانچ تک پہنچ چکی ہے اور رائیڈر ڈیلیوری کے لیے نکل چکا ہے۔" }, isCompleted: true, timestamp: "2026-05-20 11:30" },
        { status: "delivered", label: { en: "Delivered", ur: "کسٹمر کو ڈیلیور ہو گیا" }, description: { en: "Cash on delivery received successfully.", ur: "پیکج کسٹمر کو دے کر رقم وصول کر لی گئی ہے۔ فریج سٹینڈ پرو منتخب کرنے کا بے حد شکریہ!" }, isCompleted: true, timestamp: "2026-05-20 14:15" }
      ]
    }
  ];

  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultOrders, null, 2), "utf8");
      return defaultOrders;
    }
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Database reading warning, falling back to memory layer:", err);
    return defaultOrders;
  }
}

function saveDatabase(orders: any[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write to local orders-db.json cache:", err);
  }
}

// Ensure the local database file is initialized
let activeOrders = loadDatabase();

// API: Track an Order by ID or Phone Number
app.get("/api/orders/track", (req, res) => {
  const query = (req.query.query as string || "").trim().toUpperCase();
  if (!query) {
    return res.status(400).json({ error: "Missing tracking query parameter" });
  }

  // Reload database to get real-time edits
  activeOrders = loadDatabase();

  // Match by Order ID or strip non-digits to match Phone Number
  const cleanPhone = query.replace(/\D/g, "");
  const order = activeOrders.find(
    o => o.id.toUpperCase() === query || 
    (cleanPhone && o.phoneNumber.replace(/\D/g, "").includes(cleanPhone))
  );

  if (!order) {
    return res.status(404).json({ error: "No shipping records found. Verify your Order Tracking ID." });
  }

  return res.json(order);
});

async function sendAutoStatusUpdateEmail(toEmail: string, customerName: string, orderId: string, status: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log(`\n========================================================================\n[SIMULATED STATUS EXPORT] Status update notification to ${toEmail}:\nOrder ${orderId} is now ${status.toUpperCase()}\n========================================================================\n`);
    return;
  }

  const statusLabelsMap: Record<string, string> = {
    confirmed: "Confirmed & Verified",
    processing: "Sizing & Base Adjustment",
    packed: "Securely Packed in corrugated box",
    shipped: "Dispatched from warehouse via TCS/Leopards",
    out_for_delivery: "Awaiting delivery with TCS/Leopards Courier Rider",
    delivered: "Successfully Delivered!"
  };

  const niceStatus = statusLabelsMap[status] || status.toUpperCase();
  const subject = `[FridgeStand Pro] Shipping Status Updated: ${niceStatus} (#${orderId})`;
  
  const text = `
Dear ${customerName},

The shipping status of your FridgeStand Pro Order #${orderId} was updated in our system:

Current Stage: ${niceStatus}

You can track your order's real-time Progress Timeline here:
Your Website Order Tracker

Thank you for choosing FridgeStand Pro Pakistan. If you have any inquiries, please contact our support desk or reply to this email.
  `;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e1e8ed; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0f172a; padding: 20px; text-align: center; color: #ffffff;">
        <h2 style="margin:0; font-size: 20px;">Shipping status updated!</h2>
      </div>
      <div style="padding: 24px; color: #334155;">
        <p style="font-size: 15px; font-weight: bold; margin-top: 0;">Dear ${customerName},</p>
        <p>The logistics desk has updated the progress tier of your order <strong>#${orderId}</strong>.</p>
        
        <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px; border-radius: 4px; margin: 20px 0;">
          <span style="display: block; font-size: 12px; color: #64748b; font-weight: bold; text-transform: uppercase;">Status Tier</span>
          <span style="font-size: 18px; color: #020617; font-weight: bold;">${niceStatus}</span>
        </div>

        <p>Your stand has been adjusted, polished, and passed through all high-load static checks prior to dispatch.</p>
        
        <p style="margin-top: 24px;">Thank you for choosing FridgeStand Pro Pakistan (muhammadnomankhan482@gmail.com).</p>
      </div>
      <div style="background-color: #f1f5f9; padding: 12px; font-size: 11px; text-align: center; color: #64748b; border-top: 1px solid #e2e8f0;">
        FridgeStand Pro Support Desk — muhammadnomankhan482@gmail.com
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: parseInt(SMTP_PORT || "587"),
      secure: SMTP_PORT === "465",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      tls: { rejectUnauthorized: false }
    });

    await transporter.sendMail({
      from: `"FridgeStand Pro Desk" <${SMTP_USER}>`,
      to: toEmail,
      subject,
      text,
      html
    });
    console.log(`[SMTP Live Dispatch] Message update sent to customer ${toEmail} successfully.`);
  } catch (err) {
    console.error("[SMTP Live Dispatch Error during status update]", err);
  }
}

// API: Submit Any Website Form & Deliver Email to muhammadnomankhan482@gmail.com
app.post("/api/submit-form", async (req, res) => {
  const {
    formType,
    customerName,
    phoneNumber,
    email,
    productName,
    productVariant,
    quantity,
    message,
    address,
    city,
    orderDetails
  } = req.body;

  // Simple runtime validation checks
  if (!customerName || !phoneNumber) {
    return res.status(400).json({ error: "Required fields (Name, Phone) are missing." });
  }

  const currentDate = new Date();
  const submissionDateStr = currentDate.toLocaleString("en-PK", { timeZone: "Asia/Karachi" });

  // 1. Generate Dynamic, City-based Order ID to mimic commercial courier labels (FSKHI-1002, FSLHR-9481, FSPK-1102)
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  let cityCode = "PK";
  if (city) {
    const cleanCity = city.toLowerCase().trim();
    if (cleanCity.includes("karachi")) cityCode = "KHI";
    else if (cleanCity.includes("lahore")) cityCode = "LHR";
    else if (cleanCity.includes("islamabad") || cleanCity.includes("rawalpindi")) cityCode = "ISB";
    else if (cleanCity.includes("faisalabad")) cityCode = "FSD";
    else if (cleanCity.includes("multan")) cityCode = "MUX";
    else if (cleanCity.includes("peshawar")) cityCode = "PEW";
    else if (cleanCity.includes("quetta")) cityCode = "QTA";
    else cityCode = "PK";
  }
  const autoGeneratedOrderId = `FS${cityCode}-${randomNum}`;

  // 2. Draft absolute professional HTML & Text Bodies for the Email
  const titleMap = {
    contact: "New Customer Care Support Ticket",
    order: "New Cash On Delivery (COD) Order!",
    inquiry: "Standard Product Information Inquiry",
    whatsapp_backup: "WhatsApp Checkout Fallback Backup Record",
    newsletter: "Newsletter Insights Subscription Entry",
    dealer: "Wholesale & Business Partnership Application"
  };

  const currentFormTitle = titleMap[formType as keyof typeof titleMap] || "Website Form Entry";
  const emailSubject = `[FridgeStand Pro] ${currentFormTitle} - ${customerName}`;

  const resolvedVariant = productVariant || "Standard Heavy Duty Base";

  const emailTextContent = `
========================================
FRIDGESTAND PRO - FORM ENTRY SUMMARY
========================================
Ref ID: ${autoGeneratedOrderId}
Form Type: ${currentFormTitle} (Key: ${formType})
Submitted At: ${submissionDateStr} (PKT)

CUSTOMER CONTACT:
----------------------------------------
- Full Name: ${customerName}
- WhatsApp / Phone: ${phoneNumber}
- Email: ${email || "Not Provided"}

TRANSACTION DETAILS:
----------------------------------------
- Core Product Required: ${productName || "General Support"}
- Selected Variant: ${resolvedVariant}
- Ordered Units: ${quantity || 1}
- Delivery Target City: ${city || "Not Specified"}
- Delivery Address: ${address || "Not Provided"}

MESSAGE / NOTES:
----------------------------------------
"${message || "Customer left no specific notes."}"

----------------------------------------
Order Log Details: ${orderDetails || "None"}
========================================
  `;

  const emailHtmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 650px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
      <div style="background-color: #0f172a; padding: 24px; color: #ffffff; text-align: center;">
        <h1 style="margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 0.05em;">FridgeStand Pro Pakistan</h1>
        <p style="margin: 6px 0 0; font-size: 14px; color: #94a3b8; font-family: monospace;">Secure eCommerce Automation Node</p>
      </div>

      <div style="padding: 24px; background-color: #f8fafc;">
        <div style="background-color: #ffffff; padding: 20px; border-radius: 6px; border-left: 5px solid #10b981; box-shadow: 0 1px 3px rgba(0,0,0,0.02);">
          <h2 style="margin: 0 0 16px; color: #020617; font-size: 18px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px;">
            ${currentFormTitle}
          </h2>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; color: #64748b; width: 140px; font-weight: bold;">Tracking Ref ID:</td>
              <td style="padding: 6px 0; color: #0f172a; font-family: monospace; font-weight: bold; font-size: 15px;">${autoGeneratedOrderId}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: bold;">Date & Time (PKT):</td>
              <td style="padding: 6px 0; color: #0f172a;">${submissionDateStr}</td>
            </tr>
          </table>
        </div>

        <h3 style="color: #0f172a; font-size: 15px; margin: 24px 0 10px; text-transform: uppercase; letter-spacing: 0.03em;">Customer Identity</h3>
        <table style="width: 100%; background-color: #ffffff; padding: 16px; border-radius: 6px; font-size: 14px; box-shadow: 0 1px 3px rgba(0,0,0,0.02);">
          <tr>
            <td style="padding: 6px 0; color: #64748b; width: 140px;">Customer Name:</td>
            <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${customerName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Phone / WhatsApp:</td>
            <td style="padding: 6px 0; color: #10b981; font-weight: bold;">
              <a href="https://wa.me/${phoneNumber.replace(/\D/g, "")}" style="color: #10b981; text-decoration: none;">${phoneNumber} (Click to WhatsApp)</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Email Address:</td>
            <td style="padding: 6px 0; color: #0f172a;">${email || "<em>Not Provided</em>"}</td>
          </tr>
        </table>

        <h3 style="color: #0f172a; font-size: 15px; margin: 24px 0 10px; text-transform: uppercase; letter-spacing: 0.03em;">Itemization & Logistics</h3>
        <table style="width: 100%; background-color: #ffffff; padding: 16px; border-radius: 6px; font-size: 14px; box-shadow: 0 1px 3px rgba(0,0,0,0.02);">
          <tr>
            <td style="padding: 6px 0; color: #64748b; width: 140px;">Appliance Stand:</td>
            <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${productName || "General Support Inquirer"}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Selected Variant:</td>
            <td style="padding: 6px 0; color: #0d9488; font-weight: bold;">${resolvedVariant}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Quantity (No. of units):</td>
            <td style="padding: 6px 0; color: #0f172a;">${quantity || 1} units</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Target Destination:</td>
            <td style="padding: 6px 0; color: #ef4444; font-weight: bold;">${city || "Not Specified"}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">Full Address:</td>
            <td style="padding: 6px 0; color: #0f172a;">${address || "No delivery address supplied."}</td>
          </tr>
        </table>

        <h3 style="color: #0f172a; font-size: 15px; margin: 24px 0 10px; text-transform: uppercase; letter-spacing: 0.03em;">Notes & Specifications</h3>
        <div style="background-color: #ffffff; padding: 16px; border-radius: 6px; font-size: 14px; line-height: 1.6; color: #334155; box-shadow: 0 1px 3px rgba(0,0,0,0.02); font-style: italic;">
          "${message || "No custom message or order requirements added."}"
        </div>
      </div>

      <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b;">
        This automated customer transaction report has been securely synchronized with the FridgeStand database.<br/>
        <strong>Logistics Node Manager:</strong> <a href="mailto:muhammadnomankhan482@gmail.com" style="color: #0f172a; text-decoration: underline;">muhammadnomankhan482@gmail.com</a>
      </div>
    </div>
  `;

  // 3. Fire Email Delivery via SMTP (Checks for environment credentials)
  let emailDeliverySuccess = false;
  let emailDeliveryMsg = "Internal processing logged.";

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: parseInt(SMTP_PORT || "587"),
        secure: SMTP_PORT === "465",
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS
        },
        tls: {
          rejectUnauthorized: false
        }
      });

      // Send order notifications to both admin and customer (if provided)
      const recipientList = email ? `muhammadnomankhan482@gmail.com, ${email}` : "muhammadnomankhan482@gmail.com";

      await transporter.sendMail({
        from: `"FridgeStand Pro Core" <${SMTP_USER}>`,
        to: recipientList,
        subject: emailSubject,
        text: emailTextContent,
        html: emailHtmlContent
      });

      emailDeliverySuccess = true;
      emailDeliveryMsg = `Nodemailer dispatched to recipient list: ${recipientList}`;
      console.log(`[SMTP Live Dispatch] Message completely sent successfully.`);
    } catch (smtpError) {
      console.error("[SMTP Live Dispatch Error]", smtpError);
      emailDeliveryMsg = `SMTP server rejected dispatch. Saved to console pipeline instead. Details: ${smtpError}`;
    }
  } else {
    // Elegant fallback simulation
    console.log(`
========================================================================
[SIMULATED EMAIL DELIVERY ENGINE]
EMAIL TO: muhammadnomankhan482@gmail.com ${email ? "AND CLIENT: " + email : ""}
SUBJECT: ${emailSubject}
------------------------------------------------------------------------
${emailTextContent}
========================================================================
    `);
    emailDeliverySuccess = true; // marked success for visual preview seamless testing
    emailDeliveryMsg = "Piped directly to secure terminal logging fallback pipeline (SMTP env variables not configured).";
  }

  // 4. Save to Database if it is an Order or Inquiry so the customer can instantly track it in real-time
  if (formType === "order" || formType === "whatsapp_backup") {
    const productsPrices = {
      "FridgeStand Pro - Standard Stable Stand": 2499,
      "FridgeStand Pro - Premium Adjustable Roller Stand": 3499,
      "FridgeStand Pro - Super-Load Heavy Duty Multi-functional Base": 4499,
      "Universal Anti-Vibration Washing Machine & Stand": 3999
    };

    const chosenPrice = productsPrices[productName as keyof typeof productsPrices] || 3499;
    const finalTotal = (chosenPrice * (quantity || 1)) + 250; // flat rs 250 delivery

    // Populate tracking logs
    const newOrder = {
      id: autoGeneratedOrderId,
      customerName,
      phoneNumber,
      email: email || "",
      address: address || "Not provided (WhatsApp dispatch)",
      city: city || "Karachi",
      productName: productName || "FridgeStand Pro - Premium Adjustable Roller Stand",
      productVariant: resolvedVariant,
      quantity: quantity || 1,
      totalPrice: finalTotal,
      message: message || "",
      createdAt: currentDate.toISOString(),
      shippingStatus: "confirmed",
      dispatchDate: new Date(currentDate.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      estimatedDeliveryDate: new Date(currentDate.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      stages: [
        { status: "confirmed", label: { en: "Order Confirmed", ur: "آرڈر کنفرم کر دیا گیا" }, description: { en: "Your order is recorded and verified by our support desk.", ur: "آرڈر موصول ہو چکا ہے اور کسٹمر کیئر ڈیسک نے اس کی تصدیق کر دی ہے۔" }, isCompleted: true, timestamp: submissionDateStr.substring(0, 16) },
        { status: "processing", label: { en: "Processing", ur: "تیاری کا عمل جاری" }, description: { en: "We are sizing the heavy-duty steel shafts based on regular appliance dimensions.", ur: "ہم آپ کی پروڈکٹ کے پائپوں کو فریج کے باقاعدہ سائز کے مطابق ایڈجسٹ کر رہے ہیں۔" }, isCompleted: false },
        { status: "packed", label: { en: "Packed & Secure", ur: "آرڈر پیک کر دیا گیا ہے" }, description: { en: "Corner stabilizer pads and double steel pipes placed in heavy corrugated boxes.", ur: "کارنر گریپرز اور پائپوں کو مضبوط ڈبے میں ببل ریپ کے ساتھ پیک کر دیا گیا ہے۔" }, isCompleted: false },
        { status: "shipped", label: { en: "Shipped (In Transit)", ur: "روانہ کر دیا گیا (ان ٹرانزٹ)" }, description: { en: "Dispatched through Leopards/TCS Courier with Cash On Delivery manifest.", ur: "لیپرڈز یا ٹی سی ایس کوریئر کے ذریعے کیش آن ڈیلیوری رسید کے ساتھ روانہ کر دیا گیا ہے۔" }, isCompleted: false },
        { status: "out_for_delivery", label: { en: "Out for Delivery", ur: "ڈیلیوری رائیڈر کے پاس ہے" }, description: { en: "Consignment reached your local station and is with the delivery rider.", ur: "کھپت آپ کے قریبی کوریئر برانچ تک پہنچ چکی ہے اور رائیڈر ڈیلیوری کے لیے نکل چکا ہے۔" }, isCompleted: false },
        { status: "delivered", label: { en: "Delivered", ur: "کسٹمر کو ڈیلیور ہو گیا" }, description: { en: "Package handed over and payment received. Thank you for choosing FridgeStand Pro!", ur: "پیکج کسٹمر کو دے کر رقم وصول کر لی گئی ہے۔ فریج سٹینڈ پرو منتخب کرنے کا بے حد شکریہ!" }, isCompleted: false }
      ]
    };

    activeOrders = loadDatabase();
    activeOrders.unshift(newOrder); // Add to the top of list
    saveDatabase(activeOrders);
  }

  return res.json({
    success: true,
    message: "Message Sent Successfully",
    orderId: autoGeneratedOrderId,
    emailResult: emailDeliveryMsg
  });
});

// ADMIN API: Fetch all registrations/orders
app.get("/api/admin/orders", (req, res) => {
  activeOrders = loadDatabase();
  return res.json(activeOrders);
});

// ADMIN API: Edit complete order details & properties (CRM full system)
app.post("/api/admin/orders/edit", (req, res) => {
  const {
    id,
    customerName,
    phoneNumber,
    email,
    address,
    city,
    productName,
    productVariant,
    quantity,
    totalPrice,
    dispatchDate,
    estimatedDeliveryDate,
    shippingStatus,
    message
  } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Missing Order ID for editing." });
  }

  activeOrders = loadDatabase();
  const orderIndex = activeOrders.findIndex(o => o.id === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: "No order exists with this ID." });
  }

  const order = activeOrders[orderIndex];

  // Map provided changes safely
  if (customerName !== undefined) order.customerName = customerName;
  if (phoneNumber !== undefined) order.phoneNumber = phoneNumber;
  if (email !== undefined) order.email = email;
  if (address !== undefined) order.address = address;
  if (city !== undefined) order.city = city;
  if (productName !== undefined) order.productName = productName;
  if (productVariant !== undefined) order.productVariant = productVariant;
  if (quantity !== undefined) order.quantity = Number(quantity);
  if (totalPrice !== undefined) order.totalPrice = Number(totalPrice);
  if (dispatchDate !== undefined) order.dispatchDate = dispatchDate;
  if (estimatedDeliveryDate !== undefined) order.estimatedDeliveryDate = estimatedDeliveryDate;
  if (message !== undefined) order.message = message;

  // If status changes, update stages and trigger notification
  if (shippingStatus !== undefined && shippingStatus !== order.shippingStatus) {
    const oldStatus = order.shippingStatus;
    order.shippingStatus = shippingStatus;

    const statusHierarchy = ["confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered"];
    const targetIndex = statusHierarchy.indexOf(shippingStatus);
    const pkTime = new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" }).substring(0, 16);

    order.stages = order.stages.map((stage: any) => {
      const stageIndex = statusHierarchy.indexOf(stage.status);
      if (stageIndex <= targetIndex) {
        return {
          ...stage,
          isCompleted: true,
          timestamp: stage.timestamp || pkTime
        };
      } else {
        return {
          ...stage,
          isCompleted: false,
          timestamp: undefined
        };
      }
    });

    console.log(`[Status Change CRM] Order #${order.id} status modified from ${oldStatus} to ${shippingStatus}.`);

    if (order.email && order.email.includes("@")) {
      sendAutoStatusUpdateEmail(order.email, order.customerName, order.id, shippingStatus);
    }
  }

  activeOrders[orderIndex] = order;
  saveDatabase(activeOrders);

  return res.json({ success: true, updatedOrder: order });
});

// ADMIN API: Update tracking milestone
app.post("/api/admin/orders/update", (req, res) => {
  const { id, nextStatus } = req.body;
  
  if (!id || !nextStatus) {
    return res.status(400).json({ error: "Missing Order ID or Target Tracking Status." });
  }

  activeOrders = loadDatabase();
  const orderIndex = activeOrders.findIndex(o => o.id === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: "No shipping file exists for this ID." });
  }

  const order = activeOrders[orderIndex];
  const oldStatus = order.shippingStatus;
  order.shippingStatus = nextStatus;

  // Mark all preceding stages + current as completed
  const statusHierarchy = ["confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered"];
  const targetIndex = statusHierarchy.indexOf(nextStatus);

  const pkTime = new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" }).substring(0, 16);

  order.stages = order.stages.map((stage: any) => {
    const stageIndex = statusHierarchy.indexOf(stage.status);
    if (stageIndex <= targetIndex) {
      return {
        ...stage,
        isCompleted: true,
        timestamp: stage.timestamp || pkTime
      };
    } else {
      return {
        ...stage,
        isCompleted: false,
        timestamp: undefined
      };
    }
  });

  activeOrders[orderIndex] = order;
  saveDatabase(activeOrders);

  console.log(`[Status Update Flow] Order #${order.id} updated from ${oldStatus} to ${nextStatus}.`);

  // Prompt automatic email dispatch to customer if they registered an email
  if (order.email && order.email.includes("@")) {
    sendAutoStatusUpdateEmail(order.email, order.customerName, order.id, nextStatus);
  }

  return res.json({ success: true, updatedOrder: order });
});

// Mount Vite Dev Middleware in Development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serves production bundles
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FridgeStand Pro server online at http://0.0.0.0:${PORT}`);
  });
}

startServer();
