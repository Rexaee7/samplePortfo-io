import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendTelegramNotification } from "@/lib/telegram";

export async function GET(req: Request) {
  // Temporarily commented out so you can test on localhost
  // const authHeader = req.headers.get('authorization');
  // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const today = new Date();
  const targetDate = new Date();
  targetDate.setDate(today.getDate() + 3);
  const targetISO = targetDate.toISOString();

  try {
    const { data: projects } = await supabase.from('ClientProject').select('name, deadline').eq('status', 'Active').lte('deadline', targetISO).gte('deadline', today.toISOString());
    const { data: events } = await supabase.from('Event').select('title, eventDate').lte('eventDate', targetISO).gte('eventDate', today.toISOString());
    const { data: subs } = await supabase.from('Subscription').select('name, price, currency, renewalDate').eq('status', 'Active').lte('renewalDate', targetISO).gte('renewalDate', today.toISOString());
    const { data: bills } = await supabase.from('Bill').select('title, amount, currency, dueDate').eq('status', 'Pending').lte('dueDate', targetISO).gte('dueDate', today.toISOString());

    let alertMessage = `⚠️ <b>System Briefing & Reminders</b>\n\n`;
    let hasAlerts = false;

    if (projects && projects.length > 0) {
      hasAlerts = true;
      alertMessage += `<b>🚨 Project Deadlines:</b>\n`;
      projects.forEach((p: any) => alertMessage += `- ${p.name} (${new Date(p.deadline).toLocaleDateString()})\n`);
      alertMessage += `\n`;
    }

    if (events && events.length > 0) {
      hasAlerts = true;
      alertMessage += `<b>📅 Scheduled Events:</b>\n`;
      events.forEach((e: any) => {
        const d = new Date(e.eventDate);
        const dateStr = d.toLocaleDateString();
        const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        alertMessage += `- ${e.title} (${dateStr} at ${timeStr})\n`;
      });
      alertMessage += `\n`;
    }

    if (subs && subs.length > 0) {
      hasAlerts = true;
      alertMessage += `<b>💳 Upcoming Subscriptions:</b>\n`;
      subs.forEach((s: any) => alertMessage += `- ${s.name} (${s.currency || 'USD'} ${s.price})\n`);
      alertMessage += `\n`;
    }

    if (bills && bills.length > 0) {
      hasAlerts = true;
      alertMessage += `<b>🧾 Pending Bills:</b>\n`;
      bills.forEach((b: any) => alertMessage += `- ${b.title} (${b.currency || 'USD'} ${b.amount})\n`);
    }

    if (hasAlerts) {
      await sendTelegramNotification(alertMessage);
      return NextResponse.json({ success: true, message: "Financial reminders processed & sent." });
    }

    return NextResponse.json({ success: true, message: "No upcoming alerts found." });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}