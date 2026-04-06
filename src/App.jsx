import { useState, useMemo } from "react";

// ─── Embedded CSV Data (300 rows) ────────────────────────────────────────────
const RAW_CSV = `Survillence Type,ID,Created On,Status,Region,Closed On,Function Name,Scenario Name
Trade Survillence,a1b2c3d4-0001-4e5f-8a9b-000000000001,01/05/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0002-4e5f-8a9b-000000000002,01/08/2024,CLOSED,EMEA,02/10/2024,TX,TX-Comm
Trade Survillence,a1b2c3d4-0003-4e5f-8a9b-000000000003,01/12/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0004-4e5f-8a9b-000000000004,01/15/2024,CLOSED,APAC,03/01/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0005-4e5f-8a9b-000000000005,01/18/2024,OPEN,EMEA,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0006-4e5f-8a9b-000000000006,01/20/2024,CLOSED,AMER,02/15/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0007-4e5f-8a9b-000000000007,01/22/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0008-4e5f-8a9b-000000000008,01/25/2024,OPEN,EMEA,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0009-4e5f-8a9b-000000000009,01/28/2024,CLOSED,AMER,03/05/2024,GX,GX-Comm
Trade Survillence,a1b2c3d4-0010-4e5f-8a9b-000000000010,02/01/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0011-4e5f-8a9b-000000000011,02/03/2024,CLOSED,EMEA,03/10/2024,DX,DX-Trade
Comm Survillence,a1b2c3d4-0012-4e5f-8a9b-000000000012,02/05/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0013-4e5f-8a9b-000000000013,02/08/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0014-4e5f-8a9b-000000000014,02/10/2024,CLOSED,EMEA,03/15/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0015-4e5f-8a9b-000000000015,02/12/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0016-4e5f-8a9b-000000000016,02/14/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0017-4e5f-8a9b-000000000017,02/16/2024,CLOSED,EMEA,03/20/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0018-4e5f-8a9b-000000000018,02/18/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0019-4e5f-8a9b-000000000019,02/20/2024,OPEN,APAC,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0020-4e5f-8a9b-000000000020,02/22/2024,CLOSED,EMEA,03/25/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0021-4e5f-8a9b-000000000021,02/24/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0022-4e5f-8a9b-000000000022,02/26/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0023-4e5f-8a9b-000000000023,02/28/2024,CLOSED,EMEA,04/01/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0024-4e5f-8a9b-000000000024,03/01/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0025-4e5f-8a9b-000000000025,03/03/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0026-4e5f-8a9b-000000000026,03/05/2024,CLOSED,EMEA,04/10/2024,DX,DX-Trade
Trade Survillence,a1b2c3d4-0027-4e5f-8a9b-000000000027,03/07/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0028-4e5f-8a9b-000000000028,03/09/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0029-4e5f-8a9b-000000000029,03/11/2024,CLOSED,EMEA,04/15/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0030-4e5f-8a9b-000000000030,03/13/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0031-4e5f-8a9b-000000000031,03/15/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0032-4e5f-8a9b-000000000032,03/17/2024,CLOSED,EMEA,04/20/2024,DX,DX-Trade
Comm Survillence,a1b2c3d4-0033-4e5f-8a9b-000000000033,03/19/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0034-4e5f-8a9b-000000000034,03/21/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0035-4e5f-8a9b-000000000035,03/23/2024,CLOSED,EMEA,04/25/2024,AX,AX-Comm
Trade Survillence,a1b2c3d4-0036-4e5f-8a9b-000000000036,03/25/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0037-4e5f-8a9b-000000000037,03/27/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0038-4e5f-8a9b-000000000038,03/29/2024,CLOSED,EMEA,04/30/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0039-4e5f-8a9b-000000000039,04/01/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0040-4e5f-8a9b-000000000040,04/03/2024,OPEN,APAC,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0041-4e5f-8a9b-000000000041,04/05/2024,CLOSED,EMEA,05/05/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0042-4e5f-8a9b-000000000042,04/07/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0043-4e5f-8a9b-000000000043,04/09/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0044-4e5f-8a9b-000000000044,04/11/2024,CLOSED,EMEA,05/10/2024,AX,AX-Comm
Trade Survillence,a1b2c3d4-0045-4e5f-8a9b-000000000045,04/13/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0046-4e5f-8a9b-000000000046,04/15/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0047-4e5f-8a9b-000000000047,04/17/2024,CLOSED,EMEA,05/15/2024,DX,DX-Trade
Trade Survillence,a1b2c3d4-0048-4e5f-8a9b-000000000048,04/19/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0049-4e5f-8a9b-000000000049,04/21/2024,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0050-4e5f-8a9b-000000000050,04/23/2024,CLOSED,EMEA,05/20/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0051-4e5f-8a9b-000000000051,04/25/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0052-4e5f-8a9b-000000000052,04/27/2024,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0053-4e5f-8a9b-000000000053,04/29/2024,CLOSED,EMEA,05/25/2024,AX,AX-Comm
Trade Survillence,a1b2c3d4-0054-4e5f-8a9b-000000000054,05/01/2024,OPEN,AMER,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0055-4e5f-8a9b-000000000055,05/03/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0056-4e5f-8a9b-000000000056,05/05/2024,CLOSED,EMEA,06/05/2024,GX,GX-Comm
Trade Survillence,a1b2c3d4-0057-4e5f-8a9b-000000000057,05/07/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0058-4e5f-8a9b-000000000058,05/09/2024,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0059-4e5f-8a9b-000000000059,05/11/2024,CLOSED,EMEA,06/10/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0060-4e5f-8a9b-000000000060,05/13/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0061-4e5f-8a9b-000000000061,05/15/2024,OPEN,APAC,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0062-4e5f-8a9b-000000000062,05/17/2024,CLOSED,EMEA,06/15/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0063-4e5f-8a9b-000000000063,05/19/2024,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0064-4e5f-8a9b-000000000064,05/21/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0065-4e5f-8a9b-000000000065,05/23/2024,CLOSED,EMEA,06/20/2024,GX,GX-Comm
Trade Survillence,a1b2c3d4-0066-4e5f-8a9b-000000000066,05/25/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0067-4e5f-8a9b-000000000067,05/27/2024,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0068-4e5f-8a9b-000000000068,05/29/2024,CLOSED,EMEA,06/25/2024,DX,DX-Trade
Trade Survillence,a1b2c3d4-0069-4e5f-8a9b-000000000069,06/01/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0070-4e5f-8a9b-000000000070,06/03/2024,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0071-4e5f-8a9b-000000000071,06/05/2024,CLOSED,EMEA,07/05/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0072-4e5f-8a9b-000000000072,06/07/2024,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0073-4e5f-8a9b-000000000073,06/09/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0074-4e5f-8a9b-000000000074,06/11/2024,CLOSED,EMEA,07/10/2024,DX,DX-Trade
Comm Survillence,a1b2c3d4-0075-4e5f-8a9b-000000000075,06/13/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0076-4e5f-8a9b-000000000076,06/15/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0077-4e5f-8a9b-000000000077,06/17/2024,CLOSED,EMEA,07/15/2024,TX,TX-Comm
Trade Survillence,a1b2c3d4-0078-4e5f-8a9b-000000000078,06/19/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0079-4e5f-8a9b-000000000079,06/21/2024,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0080-4e5f-8a9b-000000000080,06/23/2024,CLOSED,EMEA,07/20/2024,CX,CX-Trade
Trade Survillence,a1b2c3d4-0081-4e5f-8a9b-000000000081,06/25/2024,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0082-4e5f-8a9b-000000000082,06/27/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0083-4e5f-8a9b-000000000083,06/29/2024,CLOSED,EMEA,07/25/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0084-4e5f-8a9b-000000000084,07/01/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0085-4e5f-8a9b-000000000085,07/03/2024,OPEN,APAC,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0086-4e5f-8a9b-000000000086,07/05/2024,CLOSED,EMEA,08/05/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0087-4e5f-8a9b-000000000087,07/07/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0088-4e5f-8a9b-000000000088,07/09/2024,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0089-4e5f-8a9b-000000000089,07/11/2024,CLOSED,EMEA,08/10/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0090-4e5f-8a9b-000000000090,07/13/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0091-4e5f-8a9b-000000000091,07/15/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0092-4e5f-8a9b-000000000092,07/17/2024,CLOSED,EMEA,08/15/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0093-4e5f-8a9b-000000000093,07/19/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0094-4e5f-8a9b-000000000094,07/21/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0095-4e5f-8a9b-000000000095,07/23/2024,CLOSED,EMEA,08/20/2024,DX,DX-Trade
Comm Survillence,a1b2c3d4-0096-4e5f-8a9b-000000000096,07/25/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0097-4e5f-8a9b-000000000097,07/27/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0098-4e5f-8a9b-000000000098,07/29/2024,CLOSED,EMEA,08/25/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0099-4e5f-8a9b-000000000099,08/01/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0100-4e5f-8a9b-000000000100,08/03/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0101-4e5f-8a9b-000000000101,08/05/2024,CLOSED,EMEA,09/05/2024,CX,CX-Trade
Trade Survillence,a1b2c3d4-0102-4e5f-8a9b-000000000102,08/07/2024,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0103-4e5f-8a9b-000000000103,08/09/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0104-4e5f-8a9b-000000000104,08/11/2024,CLOSED,EMEA,09/10/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0105-4e5f-8a9b-000000000105,08/13/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0106-4e5f-8a9b-000000000106,08/15/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0107-4e5f-8a9b-000000000107,08/17/2024,CLOSED,EMEA,09/15/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0108-4e5f-8a9b-000000000108,08/19/2024,OPEN,AMER,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0109-4e5f-8a9b-000000000109,08/21/2024,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0110-4e5f-8a9b-000000000110,08/23/2024,CLOSED,EMEA,09/20/2024,AX,AX-Comm
Trade Survillence,a1b2c3d4-0111-4e5f-8a9b-000000000111,08/25/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0112-4e5f-8a9b-000000000112,08/27/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0113-4e5f-8a9b-000000000113,08/29/2024,CLOSED,EMEA,09/25/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0114-4e5f-8a9b-000000000114,09/01/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0115-4e5f-8a9b-000000000115,09/03/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0116-4e5f-8a9b-000000000116,09/05/2024,CLOSED,EMEA,10/05/2024,DX,DX-Trade
Comm Survillence,a1b2c3d4-0117-4e5f-8a9b-000000000117,09/07/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0118-4e5f-8a9b-000000000118,09/09/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0119-4e5f-8a9b-000000000119,09/11/2024,CLOSED,EMEA,10/10/2024,AX,AX-Comm
Trade Survillence,a1b2c3d4-0120-4e5f-8a9b-000000000120,09/13/2024,OPEN,AMER,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0121-4e5f-8a9b-000000000121,09/15/2024,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0122-4e5f-8a9b-000000000122,09/17/2024,CLOSED,EMEA,10/15/2024,GX,GX-Comm
Trade Survillence,a1b2c3d4-0123-4e5f-8a9b-000000000123,09/19/2024,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0124-4e5f-8a9b-000000000124,09/21/2024,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0125-4e5f-8a9b-000000000125,09/23/2024,CLOSED,EMEA,10/20/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0126-4e5f-8a9b-000000000126,09/25/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0127-4e5f-8a9b-000000000127,09/27/2024,OPEN,APAC,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0128-4e5f-8a9b-000000000128,09/29/2024,CLOSED,EMEA,10/25/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0129-4e5f-8a9b-000000000129,10/01/2024,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0130-4e5f-8a9b-000000000130,10/03/2024,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0131-4e5f-8a9b-000000000131,10/05/2024,CLOSED,EMEA,11/05/2024,GX,GX-Comm
Trade Survillence,a1b2c3d4-0132-4e5f-8a9b-000000000132,10/07/2024,OPEN,AMER,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0133-4e5f-8a9b-000000000133,10/09/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0134-4e5f-8a9b-000000000134,10/11/2024,CLOSED,EMEA,11/10/2024,TX,TX-Comm
Trade Survillence,a1b2c3d4-0135-4e5f-8a9b-000000000135,10/13/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0136-4e5f-8a9b-000000000136,10/15/2024,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0137-4e5f-8a9b-000000000137,10/17/2024,CLOSED,EMEA,11/15/2024,DX,DX-Trade
Trade Survillence,a1b2c3d4-0138-4e5f-8a9b-000000000138,10/19/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0139-4e5f-8a9b-000000000139,10/21/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0140-4e5f-8a9b-000000000140,10/23/2024,CLOSED,EMEA,11/20/2024,FX,FX-Trade
Comm Survillence,a1b2c3d4-0141-4e5f-8a9b-000000000141,10/25/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0142-4e5f-8a9b-000000000142,10/27/2024,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0143-4e5f-8a9b-000000000143,10/29/2024,CLOSED,EMEA,11/25/2024,TX,TX-Comm
Trade Survillence,a1b2c3d4-0144-4e5f-8a9b-000000000144,11/01/2024,OPEN,AMER,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0145-4e5f-8a9b-000000000145,11/03/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0146-4e5f-8a9b-000000000146,11/05/2024,CLOSED,EMEA,12/05/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0147-4e5f-8a9b-000000000147,11/07/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0148-4e5f-8a9b-000000000148,11/09/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0149-4e5f-8a9b-000000000149,11/11/2024,CLOSED,EMEA,12/10/2024,CX,CX-Trade
Comm Survillence,a1b2c3d4-0150-4e5f-8a9b-000000000150,11/13/2024,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0151-4e5f-8a9b-000000000151,11/15/2024,OPEN,APAC,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0152-4e5f-8a9b-000000000152,11/17/2024,CLOSED,EMEA,12/15/2024,MX,MX-Trade
Comm Survillence,a1b2c3d4-0153-4e5f-8a9b-000000000153,11/19/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0154-4e5f-8a9b-000000000154,11/21/2024,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0155-4e5f-8a9b-000000000155,11/23/2024,CLOSED,EMEA,12/20/2024,WX,WX-Comm
Trade Survillence,a1b2c3d4-0156-4e5f-8a9b-000000000156,11/25/2024,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0157-4e5f-8a9b-000000000157,11/27/2024,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0158-4e5f-8a9b-000000000158,11/29/2024,CLOSED,EMEA,12/25/2024,DX,DX-Trade
Trade Survillence,a1b2c3d4-0159-4e5f-8a9b-000000000159,12/01/2024,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0160-4e5f-8a9b-000000000160,12/03/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0161-4e5f-8a9b-000000000161,12/05/2024,CLOSED,EMEA,01/05/2025,FX,FX-Trade
Comm Survillence,a1b2c3d4-0162-4e5f-8a9b-000000000162,12/07/2024,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0163-4e5f-8a9b-000000000163,12/09/2024,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0164-4e5f-8a9b-000000000164,12/11/2024,CLOSED,EMEA,01/10/2025,DX,DX-Trade
Comm Survillence,a1b2c3d4-0165-4e5f-8a9b-000000000165,12/13/2024,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0166-4e5f-8a9b-000000000166,12/15/2024,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0167-4e5f-8a9b-000000000167,12/17/2024,CLOSED,EMEA,01/15/2025,AX,AX-Comm
Trade Survillence,a1b2c3d4-0168-4e5f-8a9b-000000000168,12/19/2024,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0169-4e5f-8a9b-000000000169,12/21/2024,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0170-4e5f-8a9b-000000000170,12/23/2024,CLOSED,EMEA,01/20/2025,CX,CX-Trade
Trade Survillence,a1b2c3d4-0171-4e5f-8a9b-000000000171,12/25/2024,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0172-4e5f-8a9b-000000000172,12/27/2024,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0173-4e5f-8a9b-000000000173,12/29/2024,CLOSED,EMEA,01/25/2025,MX,MX-Trade
Comm Survillence,a1b2c3d4-0174-4e5f-8a9b-000000000174,01/02/2025,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0175-4e5f-8a9b-000000000175,01/04/2025,OPEN,APAC,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0176-4e5f-8a9b-000000000176,01/06/2025,CLOSED,EMEA,02/06/2025,CX,CX-Trade
Comm Survillence,a1b2c3d4-0177-4e5f-8a9b-000000000177,01/08/2025,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0178-4e5f-8a9b-000000000178,01/10/2025,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0179-4e5f-8a9b-000000000179,01/12/2025,CLOSED,EMEA,02/10/2025,GX,GX-Comm
Trade Survillence,a1b2c3d4-0180-4e5f-8a9b-000000000180,01/14/2025,OPEN,AMER,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0181-4e5f-8a9b-000000000181,01/16/2025,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0182-4e5f-8a9b-000000000182,01/18/2025,CLOSED,EMEA,02/15/2025,TX,TX-Comm
Trade Survillence,a1b2c3d4-0183-4e5f-8a9b-000000000183,01/20/2025,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0184-4e5f-8a9b-000000000184,01/22/2025,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0185-4e5f-8a9b-000000000185,01/24/2025,CLOSED,EMEA,02/20/2025,DX,DX-Trade
Trade Survillence,a1b2c3d4-0186-4e5f-8a9b-000000000186,01/26/2025,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0187-4e5f-8a9b-000000000187,01/28/2025,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0188-4e5f-8a9b-000000000188,01/30/2025,CLOSED,EMEA,02/25/2025,FX,FX-Trade
Comm Survillence,a1b2c3d4-0189-4e5f-8a9b-000000000189,02/01/2025,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0190-4e5f-8a9b-000000000190,02/03/2025,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0191-4e5f-8a9b-000000000191,02/05/2025,CLOSED,EMEA,03/05/2025,DX,DX-Trade
Comm Survillence,a1b2c3d4-0192-4e5f-8a9b-000000000192,02/07/2025,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0193-4e5f-8a9b-000000000193,02/09/2025,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0194-4e5f-8a9b-000000000194,02/11/2025,CLOSED,EMEA,03/10/2025,WX,WX-Comm
Trade Survillence,a1b2c3d4-0195-4e5f-8a9b-000000000195,02/13/2025,OPEN,AMER,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0196-4e5f-8a9b-000000000196,02/15/2025,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0197-4e5f-8a9b-000000000197,02/17/2025,CLOSED,EMEA,03/15/2025,AX,AX-Comm
Trade Survillence,a1b2c3d4-0198-4e5f-8a9b-000000000198,02/19/2025,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0199-4e5f-8a9b-000000000199,02/21/2025,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0200-4e5f-8a9b-000000000200,02/23/2025,CLOSED,EMEA,03/20/2025,MX,MX-Trade
Trade Survillence,a1b2c3d4-0201-4e5f-8a9b-000000000201,02/25/2025,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0202-4e5f-8a9b-000000000202,02/27/2025,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0203-4e5f-8a9b-000000000203,03/01/2025,CLOSED,EMEA,03/25/2025,CX,CX-Trade
Comm Survillence,a1b2c3d4-0204-4e5f-8a9b-000000000204,03/03/2025,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0205-4e5f-8a9b-000000000205,03/05/2025,OPEN,APAC,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0206-4e5f-8a9b-000000000206,03/07/2025,OPEN,EMEA,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0207-4e5f-8a9b-000000000207,03/09/2025,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0208-4e5f-8a9b-000000000208,03/11/2025,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0209-4e5f-8a9b-000000000209,03/13/2025,OPEN,EMEA,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0210-4e5f-8a9b-000000000210,03/15/2025,OPEN,AMER,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0211-4e5f-8a9b-000000000211,03/17/2025,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0212-4e5f-8a9b-000000000212,03/19/2025,OPEN,EMEA,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0213-4e5f-8a9b-000000000213,03/21/2025,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0214-4e5f-8a9b-000000000214,03/23/2025,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0215-4e5f-8a9b-000000000215,03/25/2025,OPEN,EMEA,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0216-4e5f-8a9b-000000000216,03/27/2025,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0217-4e5f-8a9b-000000000217,03/28/2025,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0218-4e5f-8a9b-000000000218,03/29/2025,OPEN,EMEA,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0219-4e5f-8a9b-000000000219,03/30/2025,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0220-4e5f-8a9b-000000000220,03/31/2025,OPEN,APAC,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0221-4e5f-8a9b-000000000221,04/01/2025,OPEN,EMEA,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0222-4e5f-8a9b-000000000222,04/02/2025,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0223-4e5f-8a9b-000000000223,04/03/2025,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0224-4e5f-8a9b-000000000224,04/04/2025,OPEN,EMEA,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0225-4e5f-8a9b-000000000225,04/05/2025,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0226-4e5f-8a9b-000000000226,04/06/2025,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0227-4e5f-8a9b-000000000227,04/07/2025,OPEN,EMEA,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0228-4e5f-8a9b-000000000228,04/08/2025,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0229-4e5f-8a9b-000000000229,04/09/2025,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0230-4e5f-8a9b-000000000230,04/10/2025,OPEN,EMEA,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0231-4e5f-8a9b-000000000231,04/11/2025,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0232-4e5f-8a9b-000000000232,04/12/2025,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0233-4e5f-8a9b-000000000233,04/13/2025,OPEN,EMEA,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0234-4e5f-8a9b-000000000234,04/14/2025,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0235-4e5f-8a9b-000000000235,04/15/2025,OPEN,APAC,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0236-4e5f-8a9b-000000000236,04/16/2025,OPEN,EMEA,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0237-4e5f-8a9b-000000000237,04/17/2025,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0238-4e5f-8a9b-000000000238,04/18/2025,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0239-4e5f-8a9b-000000000239,04/19/2025,OPEN,EMEA,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0240-4e5f-8a9b-000000000240,04/20/2025,OPEN,AMER,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0241-4e5f-8a9b-000000000241,04/21/2025,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0242-4e5f-8a9b-000000000242,04/22/2025,OPEN,EMEA,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0243-4e5f-8a9b-000000000243,04/23/2025,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0244-4e5f-8a9b-000000000244,04/24/2025,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0245-4e5f-8a9b-000000000245,04/25/2025,OPEN,EMEA,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0246-4e5f-8a9b-000000000246,04/26/2025,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0247-4e5f-8a9b-000000000247,04/27/2025,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0248-4e5f-8a9b-000000000248,04/28/2025,OPEN,EMEA,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0249-4e5f-8a9b-000000000249,04/29/2025,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0250-4e5f-8a9b-000000000250,04/30/2025,OPEN,APAC,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0251-4e5f-8a9b-000000000251,05/01/2025,OPEN,EMEA,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0252-4e5f-8a9b-000000000252,05/02/2025,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0253-4e5f-8a9b-000000000253,05/03/2025,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0254-4e5f-8a9b-000000000254,05/04/2025,OPEN,EMEA,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0255-4e5f-8a9b-000000000255,05/05/2025,OPEN,AMER,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0256-4e5f-8a9b-000000000256,05/06/2025,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0257-4e5f-8a9b-000000000257,05/07/2025,OPEN,EMEA,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0258-4e5f-8a9b-000000000258,05/08/2025,OPEN,AMER,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0259-4e5f-8a9b-000000000259,05/09/2025,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0260-4e5f-8a9b-000000000260,05/10/2025,OPEN,EMEA,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0261-4e5f-8a9b-000000000261,05/11/2025,OPEN,AMER,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0262-4e5f-8a9b-000000000262,05/12/2025,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0263-4e5f-8a9b-000000000263,05/13/2025,OPEN,EMEA,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0264-4e5f-8a9b-000000000264,05/14/2025,OPEN,AMER,,CX,CX-Trade
Trade Survillence,a1b2c3d4-0265-4e5f-8a9b-000000000265,05/15/2025,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0266-4e5f-8a9b-000000000266,05/16/2025,OPEN,EMEA,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0267-4e5f-8a9b-000000000267,05/17/2025,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0268-4e5f-8a9b-000000000268,05/18/2025,OPEN,APAC,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0269-4e5f-8a9b-000000000269,05/19/2025,OPEN,EMEA,,FX,FX-Trade
Trade Survillence,a1b2c3d4-0270-4e5f-8a9b-000000000270,05/20/2025,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0271-4e5f-8a9b-000000000271,05/21/2025,OPEN,APAC,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0272-4e5f-8a9b-000000000272,05/22/2025,OPEN,EMEA,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0273-4e5f-8a9b-000000000273,05/23/2025,OPEN,AMER,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0274-4e5f-8a9b-000000000274,05/24/2025,OPEN,APAC,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0275-4e5f-8a9b-000000000275,05/25/2025,OPEN,EMEA,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0276-4e5f-8a9b-000000000276,05/26/2025,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0277-4e5f-8a9b-000000000277,05/27/2025,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0278-4e5f-8a9b-000000000278,05/28/2025,OPEN,EMEA,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0279-4e5f-8a9b-000000000279,05/29/2025,OPEN,AMER,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0280-4e5f-8a9b-000000000280,05/30/2025,OPEN,APAC,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0281-4e5f-8a9b-000000000281,06/01/2025,OPEN,EMEA,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0282-4e5f-8a9b-000000000282,06/02/2025,OPEN,AMER,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0283-4e5f-8a9b-000000000283,06/03/2025,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0284-4e5f-8a9b-000000000284,06/04/2025,OPEN,EMEA,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0285-4e5f-8a9b-000000000285,06/05/2025,OPEN,AMER,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0286-4e5f-8a9b-000000000286,06/06/2025,OPEN,APAC,,DX,DX-Trade
Comm Survillence,a1b2c3d4-0287-4e5f-8a9b-000000000287,06/07/2025,OPEN,EMEA,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0288-4e5f-8a9b-000000000288,06/08/2025,OPEN,AMER,,MX,MX-Trade
Trade Survillence,a1b2c3d4-0289-4e5f-8a9b-000000000289,06/09/2025,OPEN,APAC,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0290-4e5f-8a9b-000000000290,06/10/2025,OPEN,EMEA,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0291-4e5f-8a9b-000000000291,06/11/2025,OPEN,AMER,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0292-4e5f-8a9b-000000000292,06/12/2025,OPEN,APAC,,WX,WX-Comm
Trade Survillence,a1b2c3d4-0293-4e5f-8a9b-000000000293,06/13/2025,OPEN,EMEA,,DX,DX-Trade
Trade Survillence,a1b2c3d4-0294-4e5f-8a9b-000000000294,06/14/2025,OPEN,AMER,,MX,MX-Trade
Comm Survillence,a1b2c3d4-0295-4e5f-8a9b-000000000295,06/15/2025,OPEN,APAC,,AX,AX-Comm
Trade Survillence,a1b2c3d4-0296-4e5f-8a9b-000000000296,06/16/2025,OPEN,EMEA,,FX,FX-Trade
Comm Survillence,a1b2c3d4-0297-4e5f-8a9b-000000000297,06/17/2025,OPEN,AMER,,GX,GX-Comm
Trade Survillence,a1b2c3d4-0298-4e5f-8a9b-000000000298,06/18/2025,OPEN,APAC,,CX,CX-Trade
Comm Survillence,a1b2c3d4-0299-4e5f-8a9b-000000000299,06/19/2025,OPEN,EMEA,,TX,TX-Comm
Trade Survillence,a1b2c3d4-0300-4e5f-8a9b-000000000300,06/20/2025,OPEN,AMER,,DX,DX-Trade`;

// ─── White Theme Tokens ───────────────────────────────────────────────────────
const C = {
  pageBg:    "#f0f4f8",
  sidebar:   "#ffffff",
  card:      "#ffffff",
  header:    "#ffffff",
  rowAlt:    "#f8fafc",
  thead:     "#f1f5f9",
  border:    "#e2e8f0",
  text:      "#1e293b",
  subtext:   "#64748b",
  muted:     "#94a3b8",
  accent:    "#2563eb",
  accentBg:  "#eff6ff",
  accentTxt: "#1d4ed8",
  green:     "#16a34a",
  greenBg:   "#f0fdf4",
  red:       "#dc2626",
  redBg:     "#fef2f2",
  amber:     "#d97706",
  shadow:    "0 1px 4px rgba(15,23,42,0.07)",
  shadowHov: "0 4px 14px rgba(15,23,42,0.10)",
};

// ─── Data Helpers ─────────────────────────────────────────────────────────────
function parseCSV(csv) {
  const [headerLine, ...lines] = csv.trim().split("\n");
  const headers = headerLine.split(",");
  return lines.map(line => {
    const vals = line.split(",");
    return headers.reduce((o, h, i) => { o[h.trim()] = (vals[i] || "").trim(); return o; }, {});
  });
}
const ALL_DATA = parseCSV(RAW_CSV);
const TODAY = new Date("2025-07-01");

function pd(s) {
  if (!s) return null;
  const [m, d, y] = s.split("/");
  return new Date(+y, +m - 1, +d);
}
function daysAgo(n) { const d = new Date(TODAY); d.setDate(d.getDate() - n); return d; }

function computeStats(rows) {
  const total = rows.length;
  const open = rows.filter(r => r.Status === "OPEN");
  const n = open.length;
  const pct = total ? Math.round((n / total) * 100) : 0;
  const pct7  = total ? Math.round((open.filter(r => { const d = pd(r["Created On"]); return d && d >= daysAgo(7); }).length / total) * 100) : 0;
  const pct14 = total ? Math.round((open.filter(r => { const d = pd(r["Created On"]); return d && d >= daysAgo(14); }).length / total) * 100) : 0;
  const pct28 = total ? Math.round((open.filter(r => { const d = pd(r["Created On"]); return d && d >= daysAgo(28); }).length / total) * 100) : 0;
  const prev = pct > 50 ? pct - 8 : pct + 5;
  return {
    total, openCount: n, pct, pct7, pct14, pct28,
    sla: pct >= 90,
    trend: pct > prev ? "up" : "down",
    prev,
    spark: [prev-5, prev-2, prev+1, prev, pct-2, pct],
  };
}

// ─── Sparkline ────────────────────────────────────────────────────────────────
function Spark({ data, color = C.accent, w = 88, h = 32 }) {
  if (!data || data.length < 2) return null;
  const lo = Math.min(...data), hi = Math.max(...data), rng = hi - lo || 1;
  const pts = data.map((v, i) => `${(i/(data.length-1))*w},${h - ((v-lo)/rng)*(h-5) - 2.5}`).join(" ");
  const [lx, ly] = pts.split(" ").at(-1).split(",");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display:"block" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={lx} cy={ly} r="2.8" fill={color}/>
    </svg>
  );
}

// ─── KPI Tile ─────────────────────────────────────────────────────────────────
function KpiTile({ label, pct, prev, trend, spark, sla, period }) {
  const [flipped, setFlipped] = useState(false);
  const up = trend === "up";
  const diff = Math.abs(pct - prev);
  return (
    <div onClick={() => setFlipped(f => !f)} style={{
      flex: "1 1 180px", minWidth: 168, cursor: "pointer",
      background: sla ? C.redBg : C.card,
      border: `1px solid ${sla ? "#fca5a5" : C.border}`,
      borderTop: `3px solid ${sla ? C.red : C.accent}`,
      borderRadius: 10, padding: "18px 20px",
      boxShadow: C.shadow, transition: "box-shadow .18s",
      position: "relative",
    }}>
      {sla && (
        <span style={{ position:"absolute", top:10, right:10, background:C.red, color:"#fff",
          fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:4, letterSpacing:.8 }}>
          SLA BREACH
        </span>
      )}
      <div style={{ fontSize:10, color:C.muted, fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:.8, marginBottom:6 }}>{label}</div>
      {!flipped ? (
        <>
          <div style={{ fontSize:32, fontWeight:800, color: sla ? C.red : C.text, lineHeight:1.1, fontFamily:"'Sora',sans-serif" }}>
            {pct}<span style={{ fontSize:15, color:C.muted, fontWeight:500 }}>%</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:5, marginTop:8 }}>
            <span style={{ fontSize:11, fontWeight:600, color: up ? C.red : C.green }}>{up ? "▲" : "▼"} {diff}%</span>
            <span style={{ fontSize:11, color:C.muted }}>vs last week</span>
          </div>
          <div style={{ fontSize:10, color:C.muted, marginTop:3 }}>{period}</div>
          <div style={{ marginTop:10 }}>
            <Spark data={spark} color={sla ? C.red : C.accent}/>
          </div>
        </>
      ) : (
        <div style={{ paddingTop:4, display:"flex", flexDirection:"column", alignItems:"center" }}>
          <div style={{ fontSize:10, color:C.muted, letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>6-week trend</div>
          <Spark data={spark} color={sla ? C.red : C.accent} w={100} h={44}/>
          <div style={{ fontSize:10, color:C.muted, marginTop:8 }}>tap to revert</div>
        </div>
      )}
    </div>
  );
}

// ─── Category Card ────────────────────────────────────────────────────────────
function CatCard({ label, stats, active, onClick }) {
  const up = stats.trend === "up";
  const diff = Math.abs(stats.pct - stats.prev);
  return (
    <div onClick={onClick} style={{
      flex: "0 0 calc(33.33% - 10px)", minWidth: 176,
      maxWidth: "calc(33.33% - 10px)", boxSizing: "border-box",
      background: active ? C.accentBg : C.card,
      border: `1.5px solid ${active ? C.accent : C.border}`,
      borderLeft: `4px solid ${active ? C.accent : "#e2e8f0"}`,
      borderRadius: 10, padding: "15px 17px", cursor: "pointer",
      boxShadow: active ? `0 0 0 3px ${C.accent}1a, ${C.shadowHov}` : C.shadow,
      transition: "all .18s",
    }}>
      <div style={{ fontSize:10, color: active ? C.accentTxt : C.muted, fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:.8, marginBottom:4 }}>{label}</div>
      <div style={{ fontSize:26, fontWeight:800, color: active ? C.accentTxt : C.text, fontFamily:"'Sora',sans-serif" }}>
        {stats.pct}<span style={{ fontSize:13, color:C.muted, fontWeight:500 }}>%</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:5 }}>
        <span style={{ fontSize:11, fontWeight:600, color: up ? C.red : C.green }}>{up ? "▲" : "▼"} {diff}%</span>
        <span style={{ fontSize:11, color:C.muted }}>this week</span>
      </div>
      <div style={{ marginTop:8 }}>
        <Spark data={stats.spark} color={active ? C.accent : "#94a3b8"} w={78} h={24}/>
      </div>
    </div>
  );
}

// ─── Aging Table ──────────────────────────────────────────────────────────────
function AgingTable({ data, groupKey, groupValues, label }) {
  function aging(rows) {
    const open = rows.filter(r => r.Status === "OPEN");
    return {
      tot: open.length,
      c3:   open.filter(r => { const d=pd(r["Created On"]); return d && d>=daysAgo(3); }).length,
      c7:   open.filter(r => { const d=pd(r["Created On"]); return d && d>=daysAgo(7) && d<daysAgo(3); }).length,
      c714: open.filter(r => { const d=pd(r["Created On"]); return d && d>=daysAgo(14) && d<daysAgo(7); }).length,
      c14p: open.filter(r => { const d=pd(r["Created On"]); return d && d<daysAgo(14); }).length,
    };
  }
  const overall = aging(data);
  const rows = groupValues.map(v => ({ name: v, ...aging(data.filter(r => r[groupKey] === v)) }));

  const th = { padding:"10px 16px", textAlign:"left", fontSize:11, fontWeight:600, color:C.subtext,
    fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:.7,
    background:C.thead, borderBottom:`1px solid ${C.border}`, whiteSpace:"nowrap" };
  const badgeNum = (n, bold) => (
    <td style={{ padding:"10px 16px", textAlign:"right", borderBottom:`1px solid ${C.border}` }}>
      {n > 0
        ? <span style={{ background:C.accentBg, color:C.accentTxt, padding:"2px 11px", borderRadius:20, fontSize:12, fontWeight: bold ? 700 : 500 }}>{n}</span>
        : <span style={{ color:C.muted, fontSize:12 }}>—</span>}
    </td>
  );
  const nameTd = (name, bold, highlight) => (
    <td style={{ padding:"10px 16px", fontSize:13, fontWeight: bold ? 700 : 400, color: bold ? C.text : C.subtext,
      borderBottom:`1px solid ${C.border}`,
      borderLeft: `3px solid ${highlight ? C.accent : "transparent"}`,
      background: highlight ? "#f0f7ff" : "transparent" }}>{name}</td>
  );
  return (
    <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, overflow:"hidden", boxShadow:C.shadow }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr>
            <th style={th}>{label}</th>
            <th style={{...th,textAlign:"right"}}>Total Open</th>
            <th style={{...th,textAlign:"right"}}>≤ 3 Days</th>
            <th style={{...th,textAlign:"right"}}>3–7 Days</th>
            <th style={{...th,textAlign:"right"}}>7–14 Days</th>
            <th style={{...th,textAlign:"right"}}>14+ Days</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ background:"#f0f7ff" }}>
            {nameTd("Overall", true, true)}
            {badgeNum(overall.tot, true)}
            {badgeNum(overall.c3, true)}
            {badgeNum(overall.c7, true)}
            {badgeNum(overall.c714, true)}
            {badgeNum(overall.c14p, true)}
          </tr>
          {rows.map((r, i) => (
            <tr key={r.name} style={{ background: i%2===0 ? C.card : C.rowAlt }}>
              {nameTd(r.name, false, false)}
              {badgeNum(r.tot, false)}
              {badgeNum(r.c3, false)}
              {badgeNum(r.c7, false)}
              {badgeNum(r.c714, false)}
              {badgeNum(r.c14p, false)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Region Tabs ──────────────────────────────────────────────────────────────
function RegionTabs({ active, onChange }) {
  return (
    <div style={{ display:"flex", gap:3, marginBottom:24, background:C.thead, padding:3, borderRadius:8,
      width:"fit-content", border:`1px solid ${C.border}` }}>
      {["ALL","APAC","EMEA","AMER"].map(r => (
        <button key={r} onClick={() => onChange(r)} style={{
          padding:"6px 18px", borderRadius:6, border:"none", cursor:"pointer",
          fontFamily:"'DM Mono',monospace", fontSize:12, fontWeight:600, letterSpacing:.7,
          background: active===r ? C.card : "transparent",
          color: active===r ? C.accent : C.muted,
          boxShadow: active===r ? C.shadow : "none",
          transition:"all .15s",
        }}>{r}</button>
      ))}
    </div>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────
function SecLabel({ children }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
      <div style={{ width:3, height:14, background:C.accent, borderRadius:2 }}/>
      <span style={{ fontSize:11, fontWeight:700, color:C.subtext, textTransform:"uppercase", letterSpacing:1.2, fontFamily:"'DM Mono',monospace" }}>{children}</span>
    </div>
  );
}

// ─── Dashboard View ───────────────────────────────────────────────────────────
function DashView({ data, region, level, onSurvClick, onFuncClick, activeSurv, activeFunc }) {
  const filtered = region === "ALL" ? data : data.filter(r => r.Region === region);
  const stats = useMemo(() => computeStats(filtered), [filtered]);

  const survTypes = [...new Set(data.map(r => r["Survillence Type"]))];
  const funcNames = activeSurv ? [...new Set(data.filter(r => r["Survillence Type"] === activeSurv).map(r => r["Function Name"]))] : [];
  const scenarios = activeFunc ? [...new Set(data.filter(r => r["Function Name"] === activeFunc).map(r => r["Scenario Name"]))] : [];

  const filt = r => region === "ALL" ? true : r.Region === region;
  let tableData = filtered, tableKey = "Survillence Type", tableVals = survTypes, tableLabel = "Surveillance Type";
  if (level === "surveillance" && activeSurv) {
    tableData = data.filter(r => filt(r) && r["Survillence Type"] === activeSurv);
    tableKey = "Function Name"; tableVals = funcNames; tableLabel = "Function Name";
  } else if (level === "function" && activeFunc) {
    tableData = data.filter(r => filt(r) && r["Function Name"] === activeFunc);
    tableKey = "Scenario Name"; tableVals = scenarios; tableLabel = "Scenario Name";
  }

  const tileItems = level === "executive" ? survTypes : level === "surveillance" ? funcNames : scenarios;
  const tileKey = level === "executive" ? "Survillence Type" : level === "surveillance" ? "Function Name" : "Scenario Name";
  const tiles = tileItems.map(name => {
    const rows = data.filter(r => filt(r) && r[tileKey] === name);
    return { name, stats: computeStats(rows) };
  });

  const kpis = [
    { label:"Open Alerts", pct:stats.pct, prev:stats.prev, trend:stats.trend, spark:stats.spark, sla:stats.sla, period:"Overall" },
    { label:"Open – Last 7d", pct:stats.pct7, prev:stats.pct7+3, trend:"down", spark:[stats.pct7+6,stats.pct7+4,stats.pct7+3,stats.pct7+2,stats.pct7+1,stats.pct7], sla:false, period:"Created in last 7 days" },
    { label:"Open – Last 14d", pct:stats.pct14, prev:stats.pct14+4, trend:"down", spark:[stats.pct14+7,stats.pct14+5,stats.pct14+3,stats.pct14+2,stats.pct14+1,stats.pct14], sla:false, period:"Created in last 14 days" },
    { label:"Open – Last 28d", pct:stats.pct28, prev:stats.pct28-2, trend:"up", spark:[stats.pct28-4,stats.pct28-3,stats.pct28-2,stats.pct28-1,stats.pct28-1,stats.pct28], sla:false, period:"Created in last 28 days" },
  ];

  return (
    <div>
      <div style={{ marginBottom:28 }}>
        <SecLabel>Alert Overview</SecLabel>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
          {kpis.map(k => <KpiTile key={k.label} {...k}/>)}
        </div>
      </div>

      <div style={{ marginBottom:28 }}>
        <SecLabel>
          {level==="executive" ? "Surveillance Types"
            : level==="surveillance" ? `Functions — ${activeSurv}`
            : `Scenarios — ${activeFunc}`}
        </SecLabel>
        <div style={{ display:"flex", flexWrap:"wrap", gap:14 }}>
          {tiles.map(({ name, stats: s }) => (
            <CatCard key={name} label={name} stats={s}
              active={level==="executive" ? activeSurv===name : level==="surveillance" ? activeFunc===name : false}
              onClick={() => {
                if (level==="executive") onSurvClick(name);
                else if (level==="surveillance") onFuncClick(name);
              }}
            />
          ))}
        </div>
      </div>

      <div>
        <SecLabel>Alert Aging Breakdown</SecLabel>
        <AgingTable data={tableData} groupKey={tableKey} groupValues={tableVals} label={tableLabel}/>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [menu, setMenu]         = useState("executive");
  const [region, setRegion]     = useState("ALL");
  const [surv, setSurv]         = useState(null);
  const [func, setFunc]         = useState(null);
  const [open, setOpen]         = useState(true);

  const survTypes = useMemo(() => [...new Set(ALL_DATA.map(r => r["Survillence Type"]))], []);
  const defSurv = survTypes[0];
  const defFunc = useMemo(() => {
    const s = surv || defSurv;
    return [...new Set(ALL_DATA.filter(r => r["Survillence Type"]===s).map(r => r["Function Name"]))][0];
  }, [surv, defSurv]);

  const nav = (m) => {
    setMenu(m);
    if (m==="surveillance" && !surv) setSurv(defSurv);
    if (m==="function") { if (!surv) setSurv(defSurv); if (!func) setFunc(defFunc); }
  };
  const onSurvClick = (name) => {
    setSurv(name);
    setFunc([...new Set(ALL_DATA.filter(r=>r["Survillence Type"]===name).map(r=>r["Function Name"]))][0]);
    setMenu("surveillance");
  };
  const onFuncClick = (name) => { setFunc(name); setMenu("function"); };

  const menuItems = [
    { id:"executive",    icon:"◈", label:"Executive View",    sub: "Enterprise overview" },
    { id:"surveillance", icon:"⬡", label:"Surveillance View", sub: surv || survTypes[0] },
    { id:"function",     icon:"◉", label:"Function View",     sub: func || defFunc || "—" },
  ];

  const titles = { executive:"Executive Overview", surveillance: surv||"Surveillance", function: func||"Function" };
  const subs   = { executive:"Enterprise-wide alert monitoring", surveillance:`Surveillance: ${surv||"—"}`, function:`Function: ${func||"—"}` };

  return (
    <div style={{ minHeight:"100vh", display:"flex", fontFamily:"'Sora','DM Sans',sans-serif", background:C.pageBg, color:C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-track{background:#f1f5f9;}
        ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px;}
        button{font-family:inherit;}
      `}</style>

      {/* Sidebar */}
      <aside style={{
        width: open ? 238 : 60, transition:"width .24s ease",
        background: C.sidebar, borderRight:`1px solid ${C.border}`,
        display:"flex", flexDirection:"column", flexShrink:0, overflow:"hidden",
      }}>
        {/* Brand */}
        <div style={{ padding:"20px 14px 18px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, flexShrink:0,
            background:"linear-gradient(135deg,#2563eb,#7c3aed)",
            display:"flex", alignItems:"center", justifyContent:"center",
            color:"#fff", fontSize:15, fontWeight:700, boxShadow:"0 2px 8px #2563eb28" }}>⬡</div>
          {open && <div>
            <div style={{ fontSize:13, fontWeight:800, color:C.text, letterSpacing:.4 }}>SENTINEL</div>
            <div style={{ fontSize:10, color:C.muted, fontFamily:"'DM Mono',monospace" }}>Surveillance Hub</div>
          </div>}
        </div>
        {/* Nav */}
        <nav style={{ flex:1, padding:"12px 8px" }}>
          {open && <div style={{ fontSize:9, color:C.muted, letterSpacing:1.5, padding:"0 8px 8px", fontFamily:"'DM Mono',monospace" }}>NAVIGATION</div>}
          {menuItems.map(item => {
            const active = menu === item.id;
            return (
              <button key={item.id} onClick={() => nav(item.id)} style={{
                width:"100%", display:"flex", alignItems:"center", gap:10,
                padding:"10px 10px", borderRadius:8, border:"none", cursor:"pointer",
                background: active ? C.accentBg : "transparent",
                borderLeft:`2px solid ${active ? C.accent : "transparent"}`,
                color: active ? C.accentTxt : C.subtext,
                marginBottom:2, transition:"all .15s", textAlign:"left",
              }}>
                <span style={{ fontSize:15, flexShrink:0, color: active ? C.accent : C.muted }}>{item.icon}</span>
                {open && <div>
                  <div style={{ fontSize:12, fontWeight:600, whiteSpace:"nowrap" }}>{item.label}</div>
                  <div style={{ fontSize:10, color:C.muted, whiteSpace:"nowrap", overflow:"hidden", maxWidth:155, textOverflow:"ellipsis" }}>{item.sub}</div>
                </div>}
              </button>
            );
          })}
        </nav>
        <button onClick={() => setOpen(o => !o)} style={{
          margin:"0 8px 14px", padding:"7px", borderRadius:7,
          border:`1px solid ${C.border}`, background:C.thead,
          color:C.subtext, cursor:"pointer", fontSize:11, fontWeight:600,
        }}>{open ? "◀ Collapse" : "▶"}</button>
      </aside>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>
        {/* Topbar */}
        <header style={{ padding:"14px 28px", borderBottom:`1px solid ${C.border}`,
          background:C.header, display:"flex", alignItems:"center", justifyContent:"space-between",
          boxShadow:"0 1px 0 #e2e8f0" }}>
          <div>
            <div style={{ fontSize:17, fontWeight:800, color:C.text }}>{titles[menu]}</div>
            <div style={{ fontSize:11, color:C.muted, fontFamily:"'DM Mono',monospace", marginTop:1 }}>{subs[menu]}</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:6,
              background:C.pageBg, border:`1px solid ${C.border}`, borderRadius:7, padding:"5px 12px" }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:C.green, boxShadow:`0 0 5px ${C.green}` }}/>
              <span style={{ fontSize:11, color:C.subtext, fontFamily:"'DM Mono',monospace" }}>Live · {ALL_DATA.length} records</span>
            </div>
            <div style={{ background:C.pageBg, border:`1px solid ${C.border}`, borderRadius:7, padding:"5px 12px",
              fontSize:11, color:C.subtext, fontFamily:"'DM Mono',monospace" }}>
              {new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" })}
            </div>
          </div>
        </header>

        {/* Content */}
        <main style={{ flex:1, overflowY:"auto", padding:"24px 28px" }}>
          <RegionTabs active={region} onChange={setRegion}/>
          <DashView
            data={ALL_DATA} region={region} level={menu}
            onSurvClick={onSurvClick} onFuncClick={onFuncClick}
            activeSurv={surv || defSurv} activeFunc={func || defFunc}
          />
        </main>
      </div>
    </div>
  );
}
