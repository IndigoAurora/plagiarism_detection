--
-- PostgreSQL database dump
--

\restrict a0KG3f8dbQZO8h5vUIklTJmtaYMVHf51Dt4sC9yp3SRiWAVePY5Em8m2ikh3qvW

-- Dumped from database version 18.3 (Debian 18.3-1.pgdg12+1)
-- Dumped by pg_dump version 18.4 (Postgres.app)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

-- *not* creating schema, since initdb creates it


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: scans; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.scans (
    id integer NOT NULL,
    "timestamp" text,
    score real,
    matching_sequences integer
);


--
-- Name: scans_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.scans_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: scans_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.scans_id_seq OWNED BY public.scans.id;


--
-- Name: scans id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.scans ALTER COLUMN id SET DEFAULT nextval('public.scans_id_seq'::regclass);


--
-- Data for Name: scans; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.scans (id, "timestamp", score, matching_sequences) FROM stdin;
1	5/26/2026, 10:10:56 AM	100	8
2	5/26/2026, 10:12:45 AM	100	8
3	5/26/2026, 10:12:48 AM	100	8
4	5/26/2026, 10:12:48 AM	100	8
5	5/26/2026, 10:13:10 AM	1	159
6	5/26/2026, 10:13:13 AM	1	159
7	5/26/2026, 10:13:45 AM	5	12
8	5/26/2026, 11:27:00 AM	5	12
9	5/26/2026, 11:27:00 AM	5	12
10	5/26/2026, 11:32:48 AM	5	12
11	5/26/2026, 11:33:03 AM	1	159
12	5/26/2026, 11:33:36 AM	5	12
13	5/26/2026, 12:09:16 PM	5	12
14	5/26/2026, 12:28:44 PM	1	159
15	5/26/2026, 12:31:26 PM	0	3
16	5/26/2026, 12:31:46 PM	0	59
17	5/26/2026, 12:31:53 PM	0	543
18	5/26/2026, 12:37:11 PM	0	59
19	5/26/2026, 12:37:17 PM	0	59
20	5/26/2026, 12:37:19 PM	0	59
21	5/26/2026, 12:38:17 PM	0	59
22	5/26/2026, 12:38:27 PM	0	59
23	5/26/2026, 12:38:27 PM	0	59
24	5/26/2026, 12:38:27 PM	0	59
25	5/26/2026, 12:38:27 PM	0	59
26	5/26/2026, 12:38:28 PM	0	59
27	5/26/2026, 12:38:28 PM	0	59
28	5/26/2026, 12:38:29 PM	0	59
29	5/26/2026, 12:38:29 PM	0	59
30	5/26/2026, 12:38:29 PM	0	59
31	5/26/2026, 12:38:29 PM	0	59
32	5/26/2026, 12:38:29 PM	0	59
33	5/26/2026, 12:38:29 PM	0	59
34	5/26/2026, 12:38:42 PM	0	59
35	5/26/2026, 12:38:43 PM	0	59
36	5/26/2026, 12:38:44 PM	0	59
37	5/26/2026, 12:38:45 PM	0	59
38	5/26/2026, 12:38:47 PM	0	59
39	5/26/2026, 12:38:48 PM	0	59
40	5/26/2026, 12:39:10 PM	8	4
41	5/26/2026, 12:39:37 PM	8	4
42	5/26/2026, 12:44:27 PM	0	6
43	5/26/2026, 12:45:41 PM	0	6
44	5/26/2026, 12:46:43 PM	0	6
45	5/26/2026, 12:47:22 PM	0	6
46	5/26/2026, 12:55:17 PM	0	6
47	5/26/2026, 12:55:18 PM	0	6
48	5/26/2026, 12:56:07 PM	0	6
49	5/26/2026, 12:57:49 PM	0	6
50	5/26/2026, 12:57:56 PM	0	6
51	5/26/2026, 12:58:01 PM	5	12
52	5/26/2026, 12:58:42 PM	5	12
53	5/26/2026, 1:11:51 PM	6	48
54	5/27/2026, 8:52:37 AM	7	144
55	5/27/2026, 8:52:37 AM	7	144
56	5/27/2026, 8:54:40 AM	2	159
57	5/27/2026, 9:11:23 AM	7	642
58	5/27/2026, 9:12:19 AM	7	642
59	5/27/2026, 9:12:31 AM	7	642
60	5/27/2026, 9:16:41 AM	100	39
61	5/27/2026, 9:17:39 AM	95	39
62	5/27/2026, 9:52:39 AM	95	39
63	5/27/2026, 9:53:09 AM	7	6
64	5/27/2026, 9:53:29 AM	0	3
65	5/27/2026, 9:54:23 AM	29	10
66	5/28/2026, 5:37:26 AM	4	151
67	5/28/2026, 5:37:26 AM	4	151
68	5/28/2026, 5:50:44 AM	100	22
69	5/29/2026, 1:14:03 PM	6	5
70	5/29/2026, 1:14:04 PM	6	5
71	6/1/2026, 12:21:52 PM	9	35
72	6/1/2026, 12:21:53 PM	9	35
73	6/1/2026, 12:21:53 PM	9	35
74	6/1/2026, 12:21:53 PM	9	35
75	6/1/2026, 12:21:53 PM	9	35
76	6/1/2026, 12:21:53 PM	9	35
77	6/1/2026, 12:21:53 PM	9	35
78	6/1/2026, 12:21:53 PM	9	35
79	6/1/2026, 12:21:53 PM	9	35
80	6/1/2026, 12:21:54 PM	9	35
81	6/1/2026, 12:22:37 PM	17	4
82	6/1/2026, 12:30:50 PM	8	5
83	6/1/2026, 12:35:20 PM	8	5
84	6/1/2026, 12:35:41 PM	8	9
85	6/1/2026, 12:36:06 PM	3	3
86	6/1/2026, 12:36:06 PM	3	3
87	6/9/2026, 6:21:29 PM	7	7
88	6/9/2026, 6:21:29 PM	7	7
89	6/9/2026, 6:21:30 PM	7	7
90	6/9/2026, 6:21:30 PM	7	7
91	6/9/2026, 6:21:30 PM	7	7
92	6/9/2026, 6:21:29 PM	7	7
93	6/9/2026, 6:21:29 PM	7	7
94	6/9/2026, 6:21:30 PM	7	7
95	6/9/2026, 6:21:29 PM	7	7
96	6/9/2026, 6:21:30 PM	7	7
97	6/9/2026, 6:21:30 PM	7	7
98	6/9/2026, 6:21:30 PM	7	7
99	6/9/2026, 6:21:42 PM	0	1
\.


--
-- Name: scans_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.scans_id_seq', 99, true);


--
-- Name: scans scans_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.scans
    ADD CONSTRAINT scans_pkey PRIMARY KEY (id);


--
-- Name: DEFAULT PRIVILEGES FOR SEQUENCES; Type: DEFAULT ACL; Schema: -; Owner: -
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres GRANT ALL ON SEQUENCES TO plagarism_detection_user;


--
-- Name: DEFAULT PRIVILEGES FOR TYPES; Type: DEFAULT ACL; Schema: -; Owner: -
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres GRANT ALL ON TYPES TO plagarism_detection_user;


--
-- Name: DEFAULT PRIVILEGES FOR FUNCTIONS; Type: DEFAULT ACL; Schema: -; Owner: -
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres GRANT ALL ON FUNCTIONS TO plagarism_detection_user;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: -; Owner: -
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres GRANT ALL ON TABLES TO plagarism_detection_user;


--
-- PostgreSQL database dump complete
--

\unrestrict a0KG3f8dbQZO8h5vUIklTJmtaYMVHf51Dt4sC9yp3SRiWAVePY5Em8m2ikh3qvW

