import {ScheduleRow} from "./ZGSupply";

/**
 * Finance's token release schedule: "20261210 ANNEX F v2 - 0G Token Release Schedule",
 * sheet "3-1. Token Allocation Breakdown" -- the version filed with Upbit and Bithumb in
 * December 2026, replacing the November "3-1" this table used to hold.
 *
 * Each row is copied from the sheet's two summary columns, in whole 0G: the projected Total
 * Supply and the Circulating Supply for that month. What is still locked is the difference,
 * and that is all this table contributes to a published figure:
 *
 *     circulating = totalIssued - (total - circulating)    // the row's total and circulating
 *
 * The sheet's total is a projection -- 1e9 plus a fixed monthly inflation figure, "shown
 * before any token burn" -- while totalIssued is what the chain has actually minted less
 * what finance has burned, which is the sheet's own definition of total supply ("total
 * coins created - coins that have been burned"). So the published total stays the chain's,
 * and only the locked part comes from finance.
 *
 * Kept as finance writes it, both columns rather than the locked figure derived from them,
 * so the next revision is a copy and not a conversion and every row can be read against
 * their sheet line for line. Circulating is rounded to whole 0G as the sheet displays it
 * (and as its notes quote it: 477,297,047 for November 2026); the cell holds a fraction.
 *
 * Rows switch at 00:00 UTC on the 22nd, the sheet's "Date of token unlock each month". The
 * sheet dates each row at month-end, the most that can be circulating by then; the label
 * is that month, so the Nov-26 row is in force from 2026-11-22 to 2026-12-21. Past the
 * final row the last one holds: Sep-29 has nothing locked, so circulating is then the
 * whole live total.
 *
 * Against 3-1 the difference is one allocation, ZeroStack (column 9): 213,999,083 0G that
 * 3-1 counted as circulating and this schedule releases monthly. 142,835,050 of it is still
 * locked at the end of November 2026, which is exactly how much more Nov-26 locks here.
 *
 * The sheet's inner consistency was checked when this was copied: each row's circulating
 * is the previous one plus that month's ten allocation columns, each total is the previous
 * one plus that month's inflation column, and the locked difference never rises.
 *
 * Updating this needs a deploy. A table that moves once a revision at most is not worth a
 * second place to look when a figure is wrong.
 */
export const TOKEN_RELEASE_SCHEDULE: ScheduleRow[] = [
	{timeline: "Sep-25", date: "2025-09-22", total: "1000000000", circulating: "213243998"},
	{timeline: "Oct-25", date: "2025-10-22", total: "1007500000", circulating: "232240142"},
	{timeline: "Nov-25", date: "2025-11-22", total: "1015000000", circulating: "251236285"},
	{timeline: "Dec-25", date: "2025-12-22", total: "1022500000", circulating: "270232429"},
	{timeline: "Jan-26", date: "2026-01-22", total: "1030000000", circulating: "289228572"},
	{timeline: "Feb-26", date: "2026-02-22", total: "1037500000", circulating: "308224716"},
	{timeline: "Mar-26", date: "2026-03-22", total: "1045000000", circulating: "327220859"},
	{timeline: "Apr-26", date: "2026-04-22", total: "1052500000", circulating: "346053299"},
	{timeline: "May-26", date: "2026-05-22", total: "1060000000", circulating: "364885739"},
	{timeline: "Jun-26", date: "2026-06-22", total: "1067500000", circulating: "383718178"},
	{timeline: "Jul-26", date: "2026-07-22", total: "1075000000", circulating: "402550618"},
	{timeline: "Aug-26", date: "2026-08-22", total: "1082500000", circulating: "421383057"},
	{timeline: "Sep-26", date: "2026-09-22", total: "1090000000", circulating: "440215497"},
	{timeline: "Oct-26", date: "2026-10-22", total: "1097266667", circulating: "458756270"},
	{timeline: "Nov-26", date: "2026-11-22", total: "1104533334", circulating: "477297047"},
	{timeline: "Dec-26", date: "2026-12-22", total: "1111800001", circulating: "495837820"},
	{timeline: "Jan-27", date: "2027-01-22", total: "1119066668", circulating: "514378592"},
	{timeline: "Feb-27", date: "2027-02-22", total: "1126333335", circulating: "532919365"},
	{timeline: "Mar-27", date: "2027-03-22", total: "1133600002", circulating: "551460137"},
	{timeline: "Apr-27", date: "2027-04-22", total: "1140866669", circulating: "570000910"},
	{timeline: "May-27", date: "2027-05-22", total: "1148133336", circulating: "588541682"},
	{timeline: "Jun-27", date: "2027-06-22", total: "1155400003", circulating: "607082456"},
	{timeline: "Jul-27", date: "2027-07-22", total: "1162666670", circulating: "625623230"},
	{timeline: "Aug-27", date: "2027-08-22", total: "1169933337", circulating: "644164003"},
	{timeline: "Sep-27", date: "2027-09-22", total: "1177200004", circulating: "662704777"},
	{timeline: "Oct-27", date: "2027-10-22", total: "1184189629", circulating: "692520592"},
	{timeline: "Nov-27", date: "2027-11-22", total: "1191179254", circulating: "722336408"},
	{timeline: "Dec-27", date: "2027-12-22", total: "1198168879", circulating: "752152223"},
	{timeline: "Jan-28", date: "2028-01-22", total: "1205158504", circulating: "781968038"},
	{timeline: "Feb-28", date: "2028-02-22", total: "1212148129", circulating: "811783854"},
	{timeline: "Mar-28", date: "2028-03-22", total: "1219137754", circulating: "841599669"},
	{timeline: "Apr-28", date: "2028-04-22", total: "1226127379", circulating: "871415485"},
	{timeline: "May-28", date: "2028-05-22", total: "1233117004", circulating: "901231300"},
	{timeline: "Jun-28", date: "2028-06-22", total: "1240106629", circulating: "931047116"},
	{timeline: "Jul-28", date: "2028-07-22", total: "1247096254", circulating: "960862931"},
	{timeline: "Aug-28", date: "2028-08-22", total: "1254085879", circulating: "990678746"},
	{timeline: "Sep-28", date: "2028-09-22", total: "1261075504", circulating: "1020494562"},
	{timeline: "Oct-28", date: "2028-10-22", total: "1267758547", circulating: "1047226017"},
	{timeline: "Nov-28", date: "2028-11-22", total: "1274441590", circulating: "1073957473"},
	{timeline: "Dec-28", date: "2028-12-22", total: "1281124633", circulating: "1100688928"},
	{timeline: "Jan-29", date: "2029-01-22", total: "1287807676", circulating: "1127420382"},
	{timeline: "Feb-29", date: "2029-02-22", total: "1294490719", circulating: "1154151837"},
	{timeline: "Mar-29", date: "2029-03-22", total: "1301173762", circulating: "1180883292"},
	{timeline: "Apr-29", date: "2029-04-22", total: "1307856805", circulating: "1207614746"},
	{timeline: "May-29", date: "2029-05-22", total: "1314539848", circulating: "1234346201"},
	{timeline: "Jun-29", date: "2029-06-22", total: "1321222891", circulating: "1261077656"},
	{timeline: "Jul-29", date: "2029-07-22", total: "1327905934", circulating: "1287809110"},
	{timeline: "Aug-29", date: "2029-08-22", total: "1334588977", circulating: "1314540565"},
	{timeline: "Sep-29", date: "2029-09-22", total: "1341272020", circulating: "1341272020"},
];
