"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REGION_GENERATION = exports.REGION_TAXONOMY = exports.REGION_SOURCES = exports.REGION_DATA = exports.REGION_CHOICES = void 0;
exports.REGION_CHOICES = [
    {
        "id": "india",
        "name": "India"
    },
    {
        "id": "southeast-asia",
        "name": "Southeast Asia"
    },
    {
        "id": "middle-east",
        "name": "Middle East and Africa"
    },
    {
        "id": "uk",
        "name": "UK"
    },
    {
        "id": "western-europe",
        "name": "Western Europe"
    },
    {
        "id": "north-america",
        "name": "United States"
    }
];
exports.REGION_DATA = [
    {
        "schema_version": "1.0.0",
        "region_id": "india",
        "region_name": "India",
        "review_status": "draft",
        "updated_at": "2026-11-03",
        "scope_note": "Draft for owner review. India only. Each rule is conditional on entity, activity and commencement. IFSC financial activities require their own scope check. Questions are discovery prompts, not claims about all Indian buyers. No payment term, language preference or purchasing habit is assumed.",
        "reader_hints": {
            "aliases": [
                "India"
            ],
            "countries": [
                {
                    "code": "IN",
                    "name": "India",
                    "aliases": [
                        "India",
                        "Bharat"
                    ],
                    "cities": [
                        "Bengaluru",
                        "Bangalore",
                        "Mumbai",
                        "New Delhi",
                        "Chennai",
                        "Hyderabad",
                        "Pune"
                    ],
                    "currencies": [
                        "INR",
                        "Indian rupee"
                    ],
                    "regulators": [
                        "Reserve Bank of India",
                        "RBI",
                        "Securities and Exchange Board of India",
                        "SEBI",
                        "Insurance Regulatory and Development Authority of India",
                        "IRDAI",
                        "Telecom Regulatory Authority of India",
                        "TRAI"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Who owns the budget, security review, data permissions and final purchase approval for this Indian buyer?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "What purchase order, invoice acceptance, currency and payment terms has this buyer actually agreed?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ],
            "data_privacy": [
                {
                    "text": "India: the Digital Personal Data Protection Rules, 2025 were notified on 14 November 2025 with an eighteen month period for phased compliance. Have the privacy owner map each proposed obligation to its effective date before promising compliance.",
                    "kind": "legal",
                    "source_ids": [
                        "I:IN-DPDP",
                        "I:IN-DPDP-PIB"
                    ],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": "For processing in scope of the Digital Personal Data Protection Act, 2023. Do not treat later commencing rules as already effective."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which languages must the Indian buying team and end users understand in the proposal, notices and support?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "Which workflow, sample data and acceptance evidence will the buyer approve before a wider rollout?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which unresolved data access, integration, support or contract issue could prevent this purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who will own a limited evaluation, its acceptance decision and the next purchase step?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "IN"
                    ],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "India: Rule 138 of the Central Goods and Services Tax Rules, 2017 links qualifying goods movements to an e way bill workflow. Establish whether the consignor, consignee or transporter owns the record.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-EWB"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Only for goods movements within the rule, subject to exemptions and current central and state requirements. Selling logistics software does not itself make the vendor the transporter."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Can the operator demonstrate the handoff from shipment documents to the transport record, including corrections and responsibility for exceptions?",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": ""
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "For a commercial bank in scope, the 2025 outsourcing directions retain responsibility with its board and senior management and require an approved outsourcing policy.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For the banks and outsourcing arrangements covered by the Reserve Bank of India (Commercial Banks: Managing Risks in Outsourcing) Directions, 2025."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "India: identify the financial activity and the buyer's regulated entity category before selecting an RBI outsourcing instrument.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "This source covers specified commercial banks. It excludes small finance banks, local area banks, payments banks and regional rural banks; do not apply it to those entities or NBFCs."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Ask the bank to confirm whether the proposed IT service is material outsourcing and which risk review and approval evidence it requires.",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For the proposed bank service only."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: for a retail or industry billing workflow supporting input tax credit, preserve the invoice, receipt and matching evidence required by CGST section 16 and rule 36.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-GST-CREDIT",
                                "I:IN-GST-DOCS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Registered recipient and eligible supplies only; no promise of credit eligibility."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ai-native",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India's AI Governance Guidelines recommend accountable and understandable systems. Use an evaluation showing failure handling, human responsibility and risks in the intended Indian use case.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-AI"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Government guidance for AI development or deployment in India. These recommendations do not establish mandatory certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ites",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "India: DoT's Revised Guidelines for Other Service Providers address the defined OSP activity. Check whether the service is voice based BPO before applying that framework.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-OSP"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Only a service within the OSP definition; not every IT outsourcing engagement."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "India: DoT opened the authorisation and licence migration route under the Telecommunications Act, 2023 in June 2026. Confirm the service category and current authorisation with the operator.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-DOT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For providing a telecommunications service or migrating an existing licence; do not assume operator authorisation applies to a software supplier."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "India: CERT In's directions under section 70B of the Information Technology Act, 2000 include incident reporting and contact requirements. Agree who classifies and reports applicable incidents.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-CERT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For entities and incidents within the directions and accompanying FAQs. An alert alone is not evidence of a reportable breach."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Ask for a demonstration of relevant event logs, reliable timestamps and the escalation path that supports the customer's CERT In duties.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CERT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Only where the customer and service fall within the directions; this is suggested evidence, not a compliance certificate."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: CERT In guidance asks application owners to assess secure development as well as final audits. Show design controls, source review and security testing evidence.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-APP-SECURE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Developing or outsourcing applications, especially government projects; guidance rather than product certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named activity. Specific means sourced differences exist for India; it does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "India: the procuring government department specifies audit rights, contract period and service terms; STQC audit supports empanelment rather than replacing purchase approval.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CLOUD-EMPANEL"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "MeitY cloud empanelment guide steps 4 to 6."
                        }
                    ],
                    "sector_regulator": [],
                    "procurement_payment": [
                        {
                            "text": "India: government cloud procurement should verify the empanelled offering, deployment model and data centre against the MeitY letter; provider name alone is insufficient.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CLOUD-EMPANEL"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Government procurement using the cloud empanelment programme, not all commercial SaaS."
                        }
                    ],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: connect shipment visibility to the responsible consignor, consignee or transporter record in the e way bill workflow.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-EWB"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Qualifying goods movement; no current threshold or API assertion."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: show the seller shipping handoff from invoice or delivery document to the responsible e way bill party.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-EWB"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Qualifying movement under rule 138; document and responsibility check only."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Ask the authorised system provider to own the storage compliance decision and nominate its delegated technical and contract reviewers. A vendor demonstration does not transfer that responsibility.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-PAY-DATA"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Payment system provider accountable under RBI's storage direction"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "India: the Payment and Settlement Systems Act, 2007 places payment system authorisation with RBI, subject to statutory exceptions. Separate the system operator from its software supplier.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-PSS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For operating a payment system in the Act's scope. IFSC activities require the separate statutory boundary check."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "The authorised payment system provider owns compliance with RBI's payment data storage direction, including providers it engages. Map the domestic and cross border data separately before approving hosting or processing.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-PAY-DATA"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Payment ecosystem data within RBI's storage direction; apply its stated exceptions and check later directions"
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Prepare the payment data flow, storage and backup evidence and the relevant system audit scope. Verify cross border handling separately rather than treating every record as a domestic payment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-PAY-DATA"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Payment system data review covered by RBI's FAQ"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "For a covered commercial bank, its board and senior management retain outsourcing accountability. Identify the contract approver under the bank's approved outsourcing policy; policy approval is not the same as signing every purchase.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Commercial bank in the scope of the 2025 outsourcing directions; excluded bank categories require separate directions"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Confirm the bank's RBI licence and legal category under the Banking Regulation Act 1949 before choosing the core banking approval path. Section 22 governs banking company licensing, subject to its exceptions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-BANK-LAW"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Core banking supplied to a banking company within this Act; other bank categories need their own scope check"
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "Map the core platform contract to the bank's outsourcing policy and risk assessment. Ask the bank to identify any nondelegable activity and the controls it must retain.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Covered commercial bank outsourcing arrangement"
                        }
                    ],
                    "data_privacy": [
                        {
                            "text": "Treat customer data access, confidentiality and the bank's continued oversight as core banking design requirements. Show the bank which provider and subcontractor roles can access its records.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Core banking arrangement assessed as outsourcing within the applicable commercial bank directions"
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Use the outsourcing review to agree evidence for continuity, recovery, audit access and an exit from the service. Demonstrate those controls with the bank's own acceptance criteria before migration approval.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Covered commercial bank outsourcing review"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "For a covered commercial bank using a lending service provider, route vendor review through the bank's outsourcing policy and delegated authority. The bank remains accountable for the outsourced service.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Commercial bank lending arrangement within the 2025 outsourcing directions; not an NBFC or other excluded bank category"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "India: the Finance Ministry confirms RBI digital lending rules apply to regulated lenders, their lending service providers and digital lending apps. Identify the actual role.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-DIGITAL-LENDING-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Framework confirmation as of July 2026; detailed current entity directions still need checking."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "India: the digital lending framework includes data privacy and grievance controls. Require the regulated lender to map the proposed data flow to its current entity rules.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-DIGITAL-LENDING-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Digital lending arrangement in RBI scope; no unsupported consent or hosting rule asserted."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Agree evidence of service boundaries, customer data controls, audit access and continuity with the bank. The current entity specific Credit Facilities Directions still need checking before adding digital lending rules.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-RBI-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Commercial bank outsourcing evidence only"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Have the adviser's compliance owner review the workflow and confirm the delegated contract approver. Its outsourcing governance remains with the intermediary's board or senior management.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-IA-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Outsourcing or compliance workflow for an investment adviser in scope"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "India: SEBI lists distinct regulations for investment advisers, research analysts, brokers, funds and portfolio managers. Identify the actual service before choosing the applicable instrument.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-SEBI"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For securities activity within SEBI scope. A software vendor is not automatically a licensed financial intermediary."
                        },
                        {
                            "text": "For a SEBI investment adviser, use the Investment Advisers Regulations 2013 with the February 2026 Master Circular. Confirm the adviser registration and whether the product supports advice, execution or both.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-IA-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "SEBI investment adviser activity; this is not the complete broker or portfolio manager regime"
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Preserve client confidentiality and legally verifiable records of advisory interactions. For telephone implementation consent, retain the time stamped audit trail required by the circular.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-IA-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Investment adviser interactions and implementation services covered by the circular"
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate risk profiling, suitability, client consent records and an export usable for the adviser's compliance audit. This evidence follows the adviser's documented obligations, not a promised investment result.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-IA-2026"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Investment adviser workflow within the circular"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Which person has delegated authority for the expense, and which person validates the tax claim? Record both from this Indian buyer's policy rather than assuming a universal job title.",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Expense approval and tax evidence workflow"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Separate expense records and tax support from operating a payment system. Confirm the actual movement of funds before selecting RBI authorisation checks, and identify the GST registered recipient making any credit claim.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-PSS",
                                "I:IN-GST-CREDIT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Expense workflow with GST claims or payment activity; each regime applies only within its scope"
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "For input tax credit support, the workflow must preserve the relevant tax documents and the supplier statement matching required by rule 36. An expense approval by itself is not the required tax evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-GST-DOCS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "GST registered recipient seeking input tax credit"
                        }
                    ],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show a receipt or invoice moving through review, supplier detail checks and a traceable credit evidence record. Have the buyer's tax reviewer confirm the workflow; do not promise that every employee expense is creditable.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-GST-CREDIT",
                                "I:IN-GST-DOCS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Evaluation of GST evidence handling, not a conclusion on a particular tax claim"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "The insurer's outsourcing committee implements its board approved policy and includes risk, finance and operations leadership. Confirm the delegated approver for this arrangement under that policy.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-INS-OPS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Insurer outsourcing within regulations 45 to 48; reinsurance exclusion applies"
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "India: the Insurance Regulatory and Development Authority Act, 1999 assigns insurance supervision to IRDAI. Identify the insurer or intermediary role before mapping obligations.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-IRDAI"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For insurance activities in scope; check the IFSC exclusion and the current product specific instrument."
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "Have the insurer check that the proposed service is permitted to be outsourced and that the contract preserves IRDAI access and the insurer's oversight.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-INS-OPS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Covered insurer outsourcing; any prohibited activity remains prohibited"
                        }
                    ],
                    "data_privacy": [
                        {
                            "text": "Protect policyholder information through the contract and after termination. The insurer must secure the return of customer data and prevent its further use after the arrangement ends.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-INS-OPS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Insurer outsourcing covered by regulation 51"
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Prepare evidence of service provider controls, data return and regulator access to relevant records, systems and audit findings. These are procurement tests derived from the insurer's outsourcing duties.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-INS-OPS"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Covered insurer outsourcing under regulations 50 to 53"
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: show the operator entity, authorised service category and current DoT permission or migration position before proposing connectivity delivery.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-DOT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Operating telecom service, not merely supplying software to an operator."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "India: TRAI's Telecom Commercial Communications Customer Preference Regulations, 2018 address registered senders and customer preference and consent. Map the intended commercial messaging route before launch.",
                            "kind": "legal",
                            "source_ids": [
                                "I:IN-TRAI"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "For commercial communications within the telecom framework; verify the current consolidated rules and amendments."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: verify the government cloud offering and data centre in the MeitY empanelment letter, then test the agreed security responsibilities.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CLOUD-EMPANEL"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Government cloud procurement only."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: CERT In application guidance supports testing authentication, authorisation and session termination together.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-APP-SECURE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Application security guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: test how an email security alert reaches the designated incident contact and the applicable CERT In reporting workflow.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CERT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Suggested evaluation for entities within the directions."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: audit social engineering exercises should assess agreed staff groups without identifying or penalising individuals. External targets require specific written consent.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-AUDIT-POLICY"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "CERT In audit guidance section 15."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: combine secure development evidence with source review and black box testing under CERT In application guidance.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-APP-SECURE"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Application development and outsourcing guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: CERT In audit guidance identifies mobile testing standards; define the tested application version and environment in the report.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-AUDIT-POLICY"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Mobile application audit."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "India: confirm the designated CERT In contact and demonstrate the monitoring to reporting escalation. Outsourcing monitoring does not identify the buyer signatory.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CERT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "In-scope incident reporting and contact duties."
                        }
                    ],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: demonstrate endpoint and network event logging with reliable timestamps against applicable CERT In logging requirements.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-CERT"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "ICT systems within the directions; suggested evidence."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "India: obtain the auditee approval for the audit team and agreed test scope before work; maintain confidential evidence handling.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-AUDIT-POLICY"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "CERT In audit engagement guidance."
                        }
                    ],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named activity; retain applicable parent notes. Specific does not mean every Indian rule is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "India: an automated scan alone is insufficient audit evidence under CERT In guidance; include manual coverage and documented limitations.",
                            "kind": "operating",
                            "source_ids": [
                                "I:IN-AUDIT-POLICY"
                            ],
                            "jurisdictions": [
                                "IN"
                            ],
                            "applies_when": "Audit assurance, not every standalone scan."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    },
    {
        "schema_version": "1.0.0",
        "region_id": "southeast-asia",
        "region_name": "Southeast Asia",
        "review_status": "draft",
        "updated_at": "2026-11-03",
        "scope_note": "Draft for owner review. This draft covers Singapore, Indonesia, Malaysia and the Philippines. Every listed country has at least one sourced topic, but legal and industry coverage is incomplete. Other Southeast Asian countries are outside the current owner scope and are not covered. A broad regional request needs a country before country law can be selected. Questions do not assert local buying habits.",
        "reader_hints": {
            "aliases": [
                "Southeast Asia",
                "South East Asia"
            ],
            "countries": [
                {
                    "code": "SG",
                    "name": "Singapore",
                    "aliases": [],
                    "cities": [],
                    "currencies": [
                        "SGD",
                        "Singapore dollar"
                    ],
                    "regulators": [
                        "Monetary Authority of Singapore"
                    ]
                },
                {
                    "code": "ID",
                    "name": "Indonesia",
                    "aliases": [],
                    "cities": [
                        "Jakarta",
                        "Surabaya"
                    ],
                    "currencies": [
                        "IDR",
                        "Indonesian rupiah"
                    ],
                    "regulators": [
                        "Bank Indonesia",
                        "Otoritas Jasa Keuangan"
                    ]
                },
                {
                    "code": "MY",
                    "name": "Malaysia",
                    "aliases": [],
                    "cities": [
                        "Kuala Lumpur"
                    ],
                    "currencies": [
                        "MYR",
                        "Malaysian ringgit"
                    ],
                    "regulators": [
                        "Bank Negara Malaysia"
                    ]
                },
                {
                    "code": "PH",
                    "name": "Philippines",
                    "aliases": [
                        "the Philippines"
                    ],
                    "cities": [
                        "Manila",
                        "Cebu"
                    ],
                    "currencies": [
                        "PHP",
                        "Philippine peso"
                    ],
                    "regulators": [
                        "Bangko Sentral ng Pilipinas"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Which named country and contracting entity are in scope, and who approves budget, risk and the purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "What currency, purchase order, invoice acceptance and payment terms has this buyer confirmed?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "data_privacy": [
                {
                    "text": "Singapore: the Personal Data Protection Act requires appropriate protection and retention controls and comparable protection for overseas transfers. Map where personal data goes and who controls it.",
                    "kind": "legal",
                    "source_ids": [
                        "I:SG-PDPA"
                    ],
                    "jurisdictions": [
                        "SG"
                    ],
                    "applies_when": "For organisations and processing in the Act's scope, subject to applicable exclusions and transfer regulations."
                },
                {
                    "text": "Indonesia: check the proposed processing against Law No. 27 of 2022 on Personal Data Protection before agreeing data access and transfer terms.",
                    "kind": "legal",
                    "source_ids": [
                        "I:ID-PDP"
                    ],
                    "jurisdictions": [
                        "ID"
                    ],
                    "applies_when": "For processing within the Indonesian law's scope. Detailed implementing requirements must be checked for the actual data flow."
                },
                {
                    "text": "Malaysia: the Personal Data Protection Act 2010 applies to personal data in commercial transactions within its scope; federal and state governments are excluded.",
                    "kind": "legal",
                    "source_ids": [
                        "I:MY-PDPA"
                    ],
                    "jurisdictions": [
                        "MY"
                    ],
                    "applies_when": "Check establishment, processing location and statutory exclusions. Read the Act with its amendments."
                },
                {
                    "text": "Philippines: Republic Act 10173, the Data Privacy Act of 2012, sets lawful processing and security requirements. Identify the personal information controller and processor roles.",
                    "kind": "legal",
                    "source_ids": [
                        "I:PH-DPA"
                    ],
                    "jurisdictions": [
                        "PH"
                    ],
                    "applies_when": "For processing in the Act's scope, with separate treatment for sensitive personal information and statutory exceptions."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which languages do the buying team, users and required notices need?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "What sample workflow and acceptance evidence will the buyer approve?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which data access, integration, support or contract issue could block the purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who owns the evaluation, acceptance decision and next purchase step?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: import permits use the Singapore Customs TradeNet process. Confirm whether the importer submits the declaration or appoints a declaring agent.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CUSTOMS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For goods imported into Singapore within the applicable permit requirements. A logistics software vendor is not automatically the declaring agent."
                        },
                        {
                            "text": "Malaysia: APAD, the land public transport agency, issues goods vehicle operator licences and goods vehicle permits.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-APAD"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "For the operator of the goods vehicles; a logistics software supplier is not an operator by default."
                        },
                        {
                            "text": "Philippines: LTFRB Memorandum Circular 98-027 requires owners of dump and cargo trucks and other private vehicles rented out for a fee to secure a franchise from the Board.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-LTFRB-TRUCKS"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "For trucks used for hire; check later LTFRB issuances."
                        },
                        {
                            "text": "Indonesia: Law 22 of 2009 on Road Traffic and Transport governs road transport; the DPR legal database links its Article 164 to Minister of Transportation Regulation 60 of 2019 on goods transport by motor vehicle on roads.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-ROAD-LAW"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For the transport operator; a logistics software supplier is not an operator by default. Check the current regulation text."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Ask the institution which outsourcing governance and risk approval process applies, and which evidence the supplier must provide.",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For the proposed Singapore financial institution engagement."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: MAS distinguishes bank outsourcing notices and guidance from guidance for other financial institutions. Classify the buyer before choosing the review.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For a financial institution and outsourcing arrangement within the relevant MAS instrument; a consultation is not a final rule."
                        },
                        {
                            "text": "Indonesia: OJK supervises banking, insurance, financing and capital market activities within its remit. Select the activity before requesting its compliance evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-OJK"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For an OJK supervised entity or activity. Payment system matters require the separately scoped payment note."
                        },
                        {
                            "text": "Malaysia: Bank Negara Malaysia supervises banking and insurance and takaful institutions under its remit. Confirm the buyer's category.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-BNM"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "For institutions within BNM supervision; do not extend this to all lenders or securities activities."
                        },
                        {
                            "text": "Philippines: BSP supervises banks and other institutions within its remit and oversees payment systems. Confirm whether the actual buyer is BSP supervised.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-BSP"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "Only for BSP supervised entities and activities."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: HR and payroll workflows must support Employment Act employee and salary records, including the applicable retention periods.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-EMPLOYMENT-RECORDS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Employers and employees covered by the Employment Act."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Indonesia: find a primary source for vertical SaaS",
                    "Malaysia: find a primary source for vertical SaaS",
                    "Philippines: find a primary source for vertical SaaS"
                ]
            },
            {
                "vertical_id": "ai-native",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore's Model AI Governance Framework for Agentic AI recommends human accountability and controls on agent actions. Show approval boundaries and failure handling in the evaluation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-AI"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Guidance for agentic AI deployment, not a certification or general software licence."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Indonesia: find a primary source for AI native",
                    "Malaysia: find a primary source for AI native",
                    "Philippines: find a primary source for AI native"
                ]
            },
            {
                "vertical_id": "ites",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: outsourced personal data processing needs documented responsibilities between the organisation and data intermediary; staff handoffs should follow the agreed processing instructions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-DATA-INTERMEDIARIES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "PDPA processing on behalf of private organisations; government outsourcing has separate requirements."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: use the PDPC lifecycle guide to demonstrate vendor onboarding, incident escalation and an agreed data exit plan.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-DATA-INTERMEDIARIES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Suggested diligence evidence, proportionate to outsourced processing risk."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Indonesia: find a primary source for ITeS",
                    "Malaysia: find a primary source for ITeS",
                    "Philippines: find a primary source for ITeS"
                ]
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: IMDA's Services Based Operations licence covers defined telecommunications service operations. Confirm whether the seller operates a service or supplies software to an operator.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-TELECOM"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only for the activity within the relevant Singapore licensing category."
                        },
                        {
                            "text": "Indonesia: Law 36 of 1999 on Telecommunications allows telecommunications operation only after a permit from the Minister (Article 11), and use of radio spectrum also needs a permit (Article 33). Check later amendments.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-TELECOM-LAW"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For telecommunications operators; a software supplier is not an operator by default."
                        },
                        {
                            "text": "Malaysia: MCMC keeps the registers of individual and class licences, including class licences for applications, network facilities, network service and content applications service providers, and handles spectrum assignment.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-MCMC-LICENCES"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Confirm whether the buyer or the service needs an individual or class licence."
                        },
                        {
                            "text": "Philippines: under Republic Act 7925, no one may conduct the business of a public telecommunications entity without a franchise, and the National Telecommunications Commission grants the certificate of public convenience and necessity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-RA7925"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "For public telecommunications entities; a software supplier is not one by default."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: the Cybersecurity Act licensing framework covers penetration testing and managed security operations centre monitoring services. Check the exact service scope.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For licensable services under the Act. Do not classify every cybersecurity product as a licensed service."
                        },
                        {
                            "text": "Malaysia: NACSA licensing under the Cyber Security Act 2024 and its provider regulations covers managed SOC monitoring and penetration testing. Establish the actual service and statutory exclusions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Only the defined licensable services and territorial scope."
                        },
                        {
                            "text": "Indonesia: BSSN, the National Cyber and Crypto Agency, reports directly to the President and lists a cyber incident reporting service and a government CSIRT among its services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-BSSN"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "National agency; check sector specific cyber rules for the buyer."
                        },
                        {
                            "text": "Philippines: the rules implementing the Cybercrime Prevention Act (RA 10175, adopted 12 August 2015) require service providers to keep traffic data and subscriber information for at least six months, and task the CICC with formulating the national cybersecurity plan.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-CYBERCRIME-IRR"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "For service providers within RA 10175; this is not a general vendor licence."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: check the supplier licence category, service scope and current certification position. The CTM grace period ends on 31 December 2026; the final CSA response does not require DPTM certification.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CYBER-LICENCE",
                                "I:SG-CYBER-CONDITIONS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Licensed cybersecurity services only; verify the current certificate and applicable transition."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends testing with synthetic or anonymised data and checking exception paths for personal data leaks before release.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "ICT systems handling personal data; guidance is not a product certificate."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Indonesia: find a primary source for software",
                    "Malaysia: find a primary source for software",
                    "Philippines: find a primary source for software"
                ]
            },
            {
                "vertical_id": "saas",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: a hosted data intermediary agreement should define processing obligations, overseas protection and the end of service data arrangements.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-DATA-INTERMEDIARIES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data processing under the PDPA; verify transfer arrangements separately."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: demonstrate secure migration and exit checks against the agreed data handling contract.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-DATA-INTERMEDIARIES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Suggested SaaS evaluation evidence from PDPC intermediary guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Indonesia: find a primary source for SaaS",
                    "Malaysia: find a primary source for SaaS",
                    "Philippines: find a primary source for SaaS"
                ]
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: distinguish a Customs permit status from a carrier arrival estimate and show which declaring party supplied the permit evidence.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CUSTOMS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Suggested import workflow evidence; not a guarantee of customs clearance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: the importer obtains the Customs permit itself or through its declaring agent; preserve that handoff in seller shipping.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CUSTOMS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Import permit workflow, including applicable goods restrictions and exceptions."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the payment institution's board and senior management oversee outsourcing under applicable MAS nonbank guidelines; confirm the delegated purchase approver.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only an institution and outsourcing arrangement within these supervisory guidelines."
                        },
                        {
                            "text": "Malaysia: an electronic money issuer's board charter identifies reserved decisions; the board approves a proposed first white label arrangement before seeking BNM approval.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-E-MONEY"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "An e-money issuer and white labelling arrangement within the policy; not a universal software purchase route."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: the Payment Services Act 2019 regulates defined payment services and exemptions. Map the actual money flow and service before choosing the MAS licence category.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For a payment service within the Act, not every supplier of payment software."
                        },
                        {
                            "text": "Indonesia: Bank Indonesia's PBI 10 of 2025 and PADG 32 of 2025 govern the payment system industry from 31 March 2026. Map the provider and supporting party roles.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For the payment activity and entities in scope; no licence or exemption is inferred."
                        },
                        {
                            "text": "Malaysia: identify whether the product issues electronic money, acquires merchants or operates a payment system; BNM uses distinct categories and requirements.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-E-MONEY",
                                "I:MY-RMIT-2026"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Activity and institution classification only; complete approval and exemption review remains pending."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: for in-scope payment institution outsourcing, demonstrate confidentiality, audit access and an exit plan.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "MAS nonbank outsourcing guidelines; a supervisory expectation, not a universal vendor licence."
                        },
                        {
                            "text": "Malaysia: e-money customer information disclosures must use the applicable BNM basis and controls; when relying on consent, retain the explicit consent and withdrawal trail.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CUSTOMER-DATA"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "A financial service provider and customer information disclosure within the policy."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: map each payment service and licence exemption boundary, then give the regulated institution the outsourcing diligence and control evidence for that service.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-PAYMENTS",
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Payment Services Act activity and, separately, an institution within the nonbank outsourcing guidelines."
                        },
                        {
                            "text": "Malaysia: map the issuer category, reserved decisions and white label responsibilities, then demonstrate technology oversight and the applicable RMiT controls.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-E-MONEY",
                                "I:MY-RMIT-2026"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "E-money case only. RMiT Part C has institution exclusions; do not impose bank cloud consultation on an excluded issuer."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: MAS Notice 658 requires an appropriate approving authority for outsourcing, proportionate to its scale and complexity. Obtain the bank's actual delegated authority.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "A bank's outsourced relevant service within Notice 658."
                        },
                        {
                            "text": "Malaysia: the bank's board approves its outsourcing framework; obtain approval evidence from the authority designated in that framework.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "A listed BNM regulated institution and in-scope outsourcing; apply policy exceptions."
                        },
                        {
                            "text": "Indonesia: the current bank IT framework assigns roles to directors, commissioners and the IT steering committee. Check its annexes and the bank's delegation for the precise approval.",
                            "kind": "operating",
                            "source_ids": [
                                "I:ID-BANK-IT-2026"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "Commercial bank IT review; the source abstract does not establish a specific purchase signatory."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: Banking Act section 7 provides the MAS bank licence application route and allows activity conditions. Establish the bank category before mapping the core banking deployment.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-BANK-LICENCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Banking business in scope; merchant bank provisions and exceptions require separate review."
                        },
                        {
                            "text": "Malaysia: confirm the bank's BNM licence and whether the Financial Services Act, Islamic Financial Services Act or development institution regime applies before selecting the deployment conditions.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Only the listed institution categories; precise licence application requirements remain pending."
                        },
                        {
                            "text": "Indonesia: PADK 1/2026 is OJK's current commercial bank IT framework, effective March 2026; its annexes cover overseas electronic system and transaction processing permissions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-BANK-IT-2026"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "Commercial banks under POJK 11/2022; this note identifies the framework, not a permission outcome."
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "Malaysia: RMiT requires first adoption of public cloud for critical systems to be discussed with BNM; later adoption uses conditional notification. Check institution exemptions and the current Appendix 7 evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-RMIT-2026"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "A bank within RMiT Part C, paragraphs 17.1 to 17.4; not all cloud use."
                        }
                    ],
                    "data_privacy": [
                        {
                            "text": "Singapore: Notice 658 controls customer information access and confidentiality, including contractual treatment when the service ends.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "A bank outsourcing customer information within Notice 658."
                        },
                        {
                            "text": "Malaysia: where the bank relies on customer consent for disclosure, preserve explicit consent and withdrawal evidence. Statutory permitted disclosures require a separate basis check.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CUSTOMER-DATA"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Customer information within the BNM policy and consent based disclosure scope."
                        },
                        {
                            "text": "Indonesia: PADK 1/2026 expressly covers data management and personal data protection for commercial bank IT. Validate the annex requirements alongside the applicable PDP law duties.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-BANK-IT-2026",
                                "I:ID-PDP"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "Commercial bank processing in scope; no unverified localisation or transfer permission is asserted."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: present documented provider diligence and a demonstration of access limits and end of contract information handling against the bank's Notice 658 assessment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "A proposed bank outsourcing; procurement evidence derived from the notice."
                        },
                        {
                            "text": "Malaysia: give the bank provider diligence, processing and backup locations, and internal approval evidence for its outsourcing review.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Evidence derived from BNM outsourcing policy, with materiality and applicable exceptions assessed."
                        },
                        {
                            "text": "Indonesia: request an evidence map against PADK 1/2026 covering provider controls, internal audit, data protection and applicable overseas processing permission forms.",
                            "kind": "operating",
                            "source_ids": [
                                "I:ID-BANK-IT-2026"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "A review checklist derived from the published abstract; detailed annex evidence remains pending."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: identify the licensed moneylender's authorised signatory and borrower data reviewer from its licence and delegation policy.",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "The current source does not establish a universal purchase approver."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: licensed moneylenders fall under the Ministry of Law Registry of Moneylenders. Its rules include physical identity verification and do not allow a fully online loan transaction.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-LENDING"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only licensed moneylenders under that regime; do not apply this condition to bank lending."
                        },
                        {
                            "text": "Indonesia: POJK 40 of 2024 addresses technology based joint funding services. Establish whether the platform is an intermediary in that regime before mapping OJK requirements.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-LENDING"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For LPBBTI activity only, not all lending or credit data software."
                        },
                        {
                            "text": "Philippines: lending companies under the Lending Company Regulation Act, RA 9474, need the SEC authority for that business. Distinguish this entity from a BSP supervised bank.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-LENDING"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "Only companies within RA 9474; software supply alone does not establish that activity."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: a licensed moneylender's borrower identity records require applicable PDPA protection and retention controls.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-PDPA"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data processing within the PDPA; separate the moneylender regime from bank lending."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: for a licensed moneylender, demonstrate the physical identity verification handoff; a wholly online loan journey would not meet the Registry's stated requirement.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-LENDING"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only Ministry of Law licensed moneylenders, not a blanket rule for all lenders."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the financial adviser's board and senior management oversee outsourcing under applicable MAS nonbank guidelines; confirm the delegated purchase approver.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only an institution and outsourcing arrangement within these supervisory guidelines."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: regulated financial advice under the Financial Advisers Act 2001 requires the relevant MAS licence unless exempt. Separate advice from general information or software supply.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-ADVISERS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For the actual regulated activity and applicable exemptions."
                        },
                        {
                            "text": "Indonesia: OJK supervises capital market activities in its remit. Identify the investment service and regulated entity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-OJK"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For capital market activities in Indonesia within OJK's authority."
                        },
                        {
                            "text": "Malaysia: Securities Commission Malaysia regulates capital market services under the Capital Markets and Services Act 2007. Map the actual regulated activity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-SC"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "For capital market entities and services within that Act."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: for in-scope financial adviser outsourcing, demonstrate confidentiality, audit access and an exit plan.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "MAS nonbank outsourcing guidelines; a supervisory expectation, not a universal vendor licence."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: show how the advice workflow preserves client information, needs analysis, product knowledge assessment and recommendation records under FAA-N16.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ADVICE-RECORDS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Financial advisers and representatives in the notice's scope; demonstrate with synthetic client records."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: who approves the expense, verifies the GST evidence and authorises the software purchase under the buyer's own delegation policy?",
                            "kind": "question",
                            "source_ids": [],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Ask the buyer; the IRAS evidence rule does not name its internal purchase signatory."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: separate expense records and IRAS tax evidence from a payment service requiring MAS authorisation. Map any money movement before deciding the latter.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-EXPENSE-GST",
                                "I:SG-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Expense software versus a regulated payment service; no licensing conclusion without the service facts."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: employee receipts containing personal data need PDPA protection and retention controls; overseas handling requires the applicable transfer safeguards.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-PDPA"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "An organisation and personal data processing within the PDPA, subject to its exceptions."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: show the invoice, employee agency evidence, reimbursement and business accounting trail. Separate private expenses; IRAS input tax eligibility has further conditions.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-EXPENSE-GST"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "A GST registered employer considering input tax for employee expenses."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the insurer's board and senior management oversee outsourcing under applicable MAS nonbank guidelines; confirm the delegated purchase approver.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only an institution and outsourcing arrangement within these supervisory guidelines."
                        },
                        {
                            "text": "Malaysia: the insurer or takaful operator's board approves its outsourcing framework; obtain approval evidence from the authority designated in that framework.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "A listed BNM regulated institution and in-scope outsourcing; apply policy exceptions."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: MAS is the responsible agency for the Insurance Act 1966. Identify whether the buyer is an insurer, insurance intermediary or another service provider.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-INSURANCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "For insurance business and entities within the Act; no licence conclusion for a software vendor."
                        },
                        {
                            "text": "Indonesia: OJK's remit includes insurance. Have the insurer or intermediary identify the current instrument for its activity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:ID-OJK"
                            ],
                            "jurisdictions": [
                                "ID"
                            ],
                            "applies_when": "For insurance entities under OJK supervision."
                        },
                        {
                            "text": "Malaysia: Bank Negara Malaysia's insurance and takaful supervision covers the institutions within its remit. Confirm the insurance or takaful entity before the compliance review.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-BNM"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "For the applicable BNM supervised institution."
                        },
                        {
                            "text": "Philippines: the Insurance Commission supervises insurance under the Insurance Code. Start the review with the insurer or intermediary's actual role.",
                            "kind": "legal",
                            "source_ids": [
                                "I:PH-INSURANCE"
                            ],
                            "jurisdictions": [
                                "PH"
                            ],
                            "applies_when": "For insurance activity within the Commission's remit."
                        },
                        {
                            "text": "Singapore: MAS distinguishes licensed insurers, authorised reinsurers and registered or exempt brokers. Confirm the entity and permission under the Insurance Act before choosing the sales route.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-INSURANCE-TYPES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Actual insurance or intermediary activity; software supply alone does not determine licensing."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: for in-scope insurer outsourcing, demonstrate confidentiality, audit access and an exit plan.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "MAS nonbank outsourcing guidelines; a supervisory expectation, not a universal vendor licence."
                        },
                        {
                            "text": "Malaysia: licensed insurers and takaful operators must maintain written policies and procedures covering the customer information lifecycle.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CUSTOMER-DATA"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "BNM Management of Customer Information and Permitted Disclosures, issued 31 October 2025: Part B, paragraphs 2.1, 5.2 and 10.6. Part C applies only to its separately defined financial institutions; do not infer insurer consent requirements from it."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: show the insurer or broker's applicable permission and the data access and exit evidence requested in its outsourcing review.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-INSURANCE-TYPES",
                                "I:SG-NONBANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Only the relevant insurance entity and in-scope outsourcing arrangement."
                        },
                        {
                            "text": "Malaysia: give the insurer or takaful operator provider diligence, processing and backup locations, and internal approval evidence for its outsourcing review.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Evidence derived from BNM outsourcing policy, with materiality and applicable exceptions assessed."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: establish the operating entity and IMDA service licence category; a software supplier is not automatically the licensed service operator.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-TELECOM"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Services Based Operations scope; facilities based operations need their separate route."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the organisation designates its registry administrator and identifies its participating aggregator; verify the sender belongs to that organisation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-SMS-REGISTRY"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "SSIR account and sender administration, not buyer purchase delegation."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: organisations using SMS Sender IDs for Singapore mobile users must register them with SSIR.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-SMS-REGISTRY"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Sender ID registry scope; messaging consent obligations remain separate."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends documenting cloud security responsibilities and incident escalation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends role based access and reviews when staff change roles.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends phishing exercises and clear incident reporting processes.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends recurring training and checks of staff awareness.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends testing exception paths for personal data exposure.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends protecting personal data on devices and testing data flows.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the provider names its Key Executive Officer and key officers in the licence application. Ask the customer separately who may authorise the service and purchase.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Provider accountability is sourced; buyer purchase delegation is not inferred."
                        },
                        {
                            "text": "Malaysia: a company licence application appoints a responsible person and supplies company and qualification evidence. The buyer must identify its own approval delegation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-CYBER-APPLICATION"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Provider application responsibility only; not a prescribed customer signatory."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: managed SOC monitoring is a licensable service under the Cybersecurity Act. Apply through CSRO; a provider offering both licensable services needs each category.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Actual licensable service, subject to the related company exception."
                        },
                        {
                            "text": "Malaysia: managed SOC monitoring falls within NACSA provider licensing. Check the service definition and exemptions before relying on a licence conclusion.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Act 854 and P.U. A 221/2024, including territorial and entity exclusions."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: information obtained through managed SOC monitoring is limited to providing that service; other uses require appropriate written customer consent or a lawful exception.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-CONDITIONS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Licensed service provider and customer information within condition 3.1(e)."
                        },
                        {
                            "text": "Malaysia: map any personal data in managed SOC monitoring logs or reports to the applicable PDPA processing, security and disclosure duties.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-PDPA"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Personal data and commercial processing within Malaysia PDPA scope; sector duties require separate assessment."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: show the managed SOC monitoring licence, traceable service records and certification scope covering the delivery environment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Evidence derived from current CSRO guidance; it does not guarantee technical outcomes."
                        },
                        {
                            "text": "Malaysia: provide the NACSA managed SOC monitoring licence and matching qualification and experience evidence; agree the customer evidence access and acceptance process.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-CYBER-LICENCE",
                                "I:MY-CYBER-APPLICATION"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Licence and provider evidence only, not a universal product certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends current endpoint defences and documented malware response.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Singapore: the provider names its Key Executive Officer and key officers in the licence application. Ask the customer separately who may authorise the service and purchase.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Provider accountability is sourced; buyer purchase delegation is not inferred."
                        },
                        {
                            "text": "Malaysia: a company licence application appoints a responsible person and supplies company and qualification evidence. The buyer must identify its own approval delegation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-CYBER-APPLICATION"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Provider application responsibility only; not a prescribed customer signatory."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Singapore: penetration testing is a licensable service under the Cybersecurity Act. Apply through CSRO; a provider offering both licensable services needs each category.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Actual licensable service, subject to the related company exception."
                        },
                        {
                            "text": "Malaysia: penetration testing falls within NACSA provider licensing. Check the service definition and exemptions before relying on a licence conclusion.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-CYBER-LICENCE"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Act 854 and P.U. A 221/2024, including territorial and entity exclusions."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Singapore: information obtained through penetration testing is limited to providing that service; other uses require appropriate written customer consent or a lawful exception.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-CONDITIONS"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Licensed service provider and customer information within condition 3.1(e)."
                        },
                        {
                            "text": "Malaysia: map any personal data in penetration testing logs or reports to the applicable PDPA processing, security and disclosure duties.",
                            "kind": "legal",
                            "source_ids": [
                                "I:MY-PDPA"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Personal data and commercial processing within Malaysia PDPA scope; sector duties require separate assessment."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: show the penetration testing licence, traceable service records and certification scope covering the delivery environment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Evidence derived from current CSRO guidance; it does not guarantee technical outcomes."
                        },
                        {
                            "text": "Malaysia: provide the NACSA penetration testing licence and matching qualification and experience evidence; agree the customer evidence access and acceptance process.",
                            "kind": "operating",
                            "source_ids": [
                                "I:MY-CYBER-LICENCE",
                                "I:MY-CYBER-APPLICATION"
                            ],
                            "jurisdictions": [
                                "MY"
                            ],
                            "applies_when": "Licence and provider evidence only, not a universal product certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Singapore: software-only supply falls outside CSRO service licensing; reassess bundled services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SG-CYBER-FAQ"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Software-only supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Singapore: PDPC guidance recommends periodic web vulnerability assessment after deployment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SG-ICT-PRACTICES"
                            ],
                            "jurisdictions": [
                                "SG"
                            ],
                            "applies_when": "Personal data systems; guidance."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    },
    {
        "schema_version": "1.0.0",
        "region_id": "middle-east",
        "region_name": "Middle East and Africa",
        "review_status": "draft",
        "updated_at": "2026-12-04",
        "scope_note": "Draft for owner review. Owner scope, 4 December 2026: the Middle East plus North Africa, Nigeria and Kenya; no other African country. Country scoped notes cover the UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait, and Egypt, Morocco, Nigeria and Kenya, with activity specific gaps still marked. Tunisia and Algeria are in scope but have no sourced notes yet. No Gulf wide or Africa wide regulatory or buying habit claim is made. UAE federal, DIFC and ADGM scopes, and Qatar QCB and QFC scopes, must be distinguished. A city alone does not select a special financial regime. Jurisdictions without notes must never inherit a neighbouring country's law.",
        "reader_hints": {
            "aliases": [
                "Middle East",
                "Gulf",
                "GCC",
                "Middle East and Africa",
                "North Africa"
            ],
            "countries": [
                {
                    "code": "AE",
                    "name": "United Arab Emirates",
                    "aliases": [
                        "UAE"
                    ],
                    "cities": [
                        "Dubai",
                        "Abu Dhabi",
                        "Sharjah"
                    ],
                    "currencies": [
                        "AED",
                        "UAE dirham"
                    ],
                    "regulators": [
                        "Central Bank of the United Arab Emirates",
                        "CBUAE",
                        "Dubai Financial Services Authority",
                        "DFSA",
                        "Financial Services Regulatory Authority",
                        "FSRA",
                        "Telecommunications and Digital Government Regulatory Authority",
                        "TDRA"
                    ]
                },
                {
                    "code": "SA",
                    "name": "Saudi Arabia",
                    "aliases": [
                        "Kingdom of Saudi Arabia",
                        "KSA"
                    ],
                    "cities": [
                        "Riyadh",
                        "Jeddah",
                        "Dammam"
                    ],
                    "currencies": [
                        "SAR",
                        "Saudi riyal"
                    ],
                    "regulators": [
                        "Saudi Central Bank",
                        "SAMA",
                        "Saudi Data and AI Authority",
                        "SDAIA",
                        "Zakat Tax and Customs Authority",
                        "ZATCA"
                    ]
                },
                {
                    "code": "QA",
                    "name": "Qatar",
                    "aliases": [],
                    "cities": [
                        "Doha"
                    ],
                    "currencies": [
                        "QAR",
                        "Qatari riyal"
                    ],
                    "regulators": []
                },
                {
                    "code": "BH",
                    "name": "Bahrain",
                    "aliases": [],
                    "cities": [
                        "Manama"
                    ],
                    "currencies": [
                        "BHD",
                        "Bahraini dinar"
                    ],
                    "regulators": []
                },
                {
                    "code": "OM",
                    "name": "Oman",
                    "aliases": [],
                    "cities": [
                        "Muscat"
                    ],
                    "currencies": [
                        "OMR",
                        "Omani rial"
                    ],
                    "regulators": []
                },
                {
                    "code": "KW",
                    "name": "Kuwait",
                    "aliases": [],
                    "cities": [
                        "Kuwait City"
                    ],
                    "currencies": [
                        "KWD",
                        "Kuwaiti dinar"
                    ],
                    "regulators": []
                },
                {
                    "code": "EG",
                    "name": "Egypt",
                    "aliases": [
                        "Egypt"
                    ],
                    "cities": [
                        "Cairo",
                        "Alexandria"
                    ],
                    "currencies": [
                        "EGP",
                        "Egyptian pound"
                    ],
                    "regulators": [
                        "Personal Data Protection Center",
                        "Egyptian Tax Authority"
                    ]
                },
                {
                    "code": "MA",
                    "name": "Morocco",
                    "aliases": [
                        "Morocco"
                    ],
                    "cities": [
                        "Casablanca",
                        "Rabat"
                    ],
                    "currencies": [
                        "MAD",
                        "Moroccan dirham"
                    ],
                    "regulators": [
                        "CNDP",
                        "Bank Al-Maghrib"
                    ]
                },
                {
                    "code": "NG",
                    "name": "Nigeria",
                    "aliases": [
                        "Nigeria"
                    ],
                    "cities": [
                        "Lagos",
                        "Abuja"
                    ],
                    "currencies": [
                        "NGN",
                        "Nigerian naira"
                    ],
                    "regulators": [
                        "Nigeria Data Protection Commission",
                        "NDPC",
                        "Nigerian Communications Commission"
                    ]
                },
                {
                    "code": "KE",
                    "name": "Kenya",
                    "aliases": [
                        "Kenya"
                    ],
                    "cities": [
                        "Nairobi",
                        "Mombasa"
                    ],
                    "currencies": [
                        "KES",
                        "Kenyan shilling"
                    ],
                    "regulators": [
                        "Office of the Data Protection Commissioner",
                        "ODPC",
                        "Central Bank of Kenya",
                        "Kenya Revenue Authority"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Which country, legal entity and activity are in scope, and who approves budget, risk and the purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "UAE: the FTA notice of 25 October 2026 phases electronic invoicing by annual revenue. Businesses with revenue of AED 50 million or more had to appoint an accredited service provider by 30 October 2026 and must implement electronic invoicing by 1 January 2027; businesses below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027. Have the finance owner confirm the entity's phase.",
                    "kind": "legal",
                    "source_ids": [
                        "I:AE-INVOICE"
                    ],
                    "jurisdictions": [
                        "AE"
                    ],
                    "applies_when": "For persons and transactions subject to the electronic invoicing regime. Do not assume every business already has the same deadline."
                },
                {
                    "text": "Saudi Arabia: ZATCA distinguishes invoice generation requirements from integration requirements introduced in notified waves. Ask finance which phase and notice apply.",
                    "kind": "legal",
                    "source_ids": [
                        "I:SA-INVOICE"
                    ],
                    "jurisdictions": [
                        "SA"
                    ],
                    "applies_when": "For taxpayers and invoices within the electronic invoicing rules; nonresident and other exclusions require checking."
                },
                {
                    "text": "Kenya: KRA requires all persons engaged in business to on-board eTIMS and issue electronic tax invoices, VAT-registered or not. A buyer cannot deduct the expense, or claim input VAT, on a supplier invoice that is not a valid eTIMS invoice, so a vendor billing Kenyan entities needs eTIMS invoicing in place.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:KE-KRA-ETIMS"
                    ],
                    "jurisdictions": [
                        "KE"
                    ],
                    "applies_when": "Supplier invoices a business in Kenya."
                },
                {
                    "text": "Egypt: the Egyptian Tax Authority requires all taxpayers to issue electronic tax invoices for goods and services from 15 December 2022, and from 1 April 2023 only entities that issue e-invoices may import, export or deal with the customs system.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:EG-ETA-EINV"
                    ],
                    "jurisdictions": [
                        "EG"
                    ],
                    "applies_when": "Supplier invoices a business in Egypt, or ships goods through Egyptian customs."
                }
            ],
            "data_privacy": [
                {
                    "text": "UAE: Federal Decree Law 45 of 2021 on personal data has exclusions, including certain sector data and free zones with their own privacy laws. Identify the entity, data and legal regime before choosing controls.",
                    "kind": "legal",
                    "source_ids": [
                        "I:AE-PDPL"
                    ],
                    "jurisdictions": [
                        "AE"
                    ],
                    "applies_when": "Apply only after checking Article 2 exclusions and the relevant implementation instruments. Do not infer DIFC or ADGM from a city name."
                },
                {
                    "text": "Saudi Arabia: the Personal Data Protection Law and the Regulation on Personal Data Transfer outside the Kingdom require an applicable transfer basis and protection review. Map overseas processing before agreeing the contract.",
                    "kind": "legal",
                    "source_ids": [
                        "I:SA-TRANSFER"
                    ],
                    "jurisdictions": [
                        "SA"
                    ],
                    "applies_when": "For personal data transfers within the Saudi regime. This is not a blanket requirement to keep every type of data in Saudi Arabia."
                },
                {
                    "text": "For Qatar, identify whether Law No. 13 of 2016 on Protecting Personal Data Privacy governs the planned electronic processing. Record the controller, processor and purpose before selecting the contract and access checks.",
                    "kind": "legal",
                    "source_ids": [
                        "I:QA-PDP"
                    ],
                    "jurisdictions": [
                        "QA"
                    ],
                    "applies_when": "Processing within this law's scope; confirm the entity's legal regime before applying it"
                },
                {
                    "text": "Bahrain has Law No. 30 of 2018 with Respect to Personal Data Protection Law. Identify the controller and processor and have the privacy reviewer confirm the current processing and transfer conditions for the proposed workflow.",
                    "kind": "legal",
                    "source_ids": [
                        "I:BH-PDP"
                    ],
                    "jurisdictions": [
                        "BH"
                    ],
                    "applies_when": "Personal data processing governed by Bahrain's law; current implementing decisions must be checked"
                },
                {
                    "text": "In Oman, use the Personal Data Protection Law with the amendments in Royal Decree 68/2026. The amendments affect scope, exemptions and automated processing. Ask the privacy reviewer to confirm which provisions govern the data flow before using an older permit or consent checklist.",
                    "kind": "legal",
                    "source_ids": [
                        "I:OM-PDP"
                    ],
                    "jurisdictions": [
                        "OM"
                    ],
                    "applies_when": "Oman personal data processing within the amended law's scope"
                },
                {
                    "text": "For Kuwait, check the applicable scope of CITRA's Data Privacy Protection Regulation issued by Decision 26 of 2024. That decision replaced the regulation under Decision 42 of 2021, so an old 2021 checklist is not a sufficient basis for the review.",
                    "kind": "legal",
                    "source_ids": [
                        "I:KW-PDP"
                    ],
                    "jurisdictions": [
                        "KW"
                    ],
                    "applies_when": "Only where the current CITRA regulation covers the entity and service; scope requires confirmation"
                },
                {
                    "text": "Nigeria: under the NDPC Guidance Notice of 19 December 2024, a controller or processor is of major importance, and must register with the NDPC, if it processes personal data of more than 200 data subjects in six months, provides commercial ICT services on devices holding another person's data, or works in listed sectors such as communication, education, financial services, insurance, e-commerce and export and import. Under section 29(1)(a) of the NDPA, a controller must ensure the processors it engages meet the controller's obligations, so expect Nigerian buyers to pass these duties to a software or service vendor by contract.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:NG-NDPC-REG"
                    ],
                    "jurisdictions": [
                        "NG"
                    ],
                    "applies_when": "Seller or buyer processes personal data of people in Nigeria."
                },
                {
                    "text": "Kenya: the ODPC Guidance Note says private sector controllers and processors, in or outside Kenya, that process personal data of people in Kenya must register if annual turnover or revenue is KES 5 million or more or they have more than 10 employees; entities in listed sectors, including financial services, telecommunications, education, hospitality, property management, direct marketing and transport, must register regardless of size. Registration certificates are valid for two years.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:KE-ODPC-REG"
                    ],
                    "jurisdictions": [
                        "KE"
                    ],
                    "applies_when": "Seller or buyer processes personal data of people in Kenya."
                },
                {
                    "text": "Egypt: MCIT stated on 12 March 2021 that Law No. 151 of 2020 obliges data collectors and processors to obtain licences, permits and approvals from the Personal Data Protection Center. That release predates the executive regulations; confirm the current licence and transfer rules with the Center before quoting them.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:EG-MCIT-PDPL"
                    ],
                    "jurisdictions": [
                        "EG"
                    ],
                    "applies_when": "Seller or buyer processes personal data of people in Egypt."
                },
                {
                    "text": "Morocco: the CNDP allows personal data transfers abroad only to countries on its list or in listed cases, such as express consent, necessity, an international agreement or express CNDP authorisation. A transfer authorisation is granted only after the underlying processing has been declared or authorised (form F118), and the CNDP gives its opinion within two months, extendable once. Plan this before hosting Moroccan buyer data outside Morocco.",
                    "kind": "legal",
                    "source_ids": [
                        "HX:MA-CNDP-TRANSFER"
                    ],
                    "jurisdictions": [
                        "MA"
                    ],
                    "applies_when": "Personal data of people in Morocco is hosted or processed outside Morocco."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which languages must the buying team, users, contract and notices support?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "What sample workflow and acceptance evidence will the buyer approve?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which hosting, access, integration, support or contract issue could block this purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who owns the evaluation, acceptance decision and next purchase step?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Saudi Arabia: the importer or exporter authorises its customs broker and defines the delegation scope and duration in Fasah.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-CUSTOMS-AUTH"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Customs delegation only; the software supplier is not automatically the broker."
                        }
                    ],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: demonstrate how the shipment workflow preserves the broker licence reference and the importer or exporter authorisation.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-CUSTOMS-AUTH"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Suggested evidence derived from the ZATCA delegation workflow."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "United Arab Emirates: find a primary source for logistics tech",
                    "Qatar: find a primary source for logistics tech",
                    "Bahrain: find a primary source for logistics tech",
                    "Oman: find a primary source for logistics tech",
                    "Kuwait: find a primary source for logistics tech"
                ]
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "UAE: Federal Decree Law 6 of 2025 covers CBUAE licensed financial activities. Confirm the entity and whether a financial free zone regime applies before selecting obligations.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CBUAE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For financial institutions and activities within the federal law; do not assume every UAE buyer is in its scope."
                        },
                        {
                            "text": "If the activity is conducted in or from DIFC, check the Dubai Financial Services Authority regime with the contracting entity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-DFSA"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "DIFC financial activity only. Dubai city alone does not establish this scope."
                        },
                        {
                            "text": "If the financial activity is in ADGM, check the Financial Services Regulatory Authority regime with the contracting entity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-FSRA"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "ADGM financial activity only. Abu Dhabi city alone does not establish this scope."
                        },
                        {
                            "text": "Saudi Arabia: the Saudi Central Bank Law gives SAMA supervisory powers over financial institutions within relevant sector laws. Identify the activity and actual regulated entity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-SAMA"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For financial institutions in SAMA's remit. Insurance and securities activities have separate subtype checks."
                        },
                        {
                            "text": "For a Qatar institution supervised by Qatar Central Bank, confirm its regulated activity and licence category under Law No. 13 of 2012. QCB's supervision remit includes banks, insurance and relevant financial technology institutions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:QA-QCB"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "Institution subject to QCB supervision; do not infer this regime solely from a Doha address"
                        },
                        {
                            "text": "For financial services conducted in or from the Qatar Financial Centre, check QFCRA authorisation under the framework established by Law No. 7 of 2005. Confirm the entity and authorised activity before choosing its regulatory checklist.",
                            "kind": "legal",
                            "source_ids": [
                                "I:QA-QFCRA"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "Only financial services in or from the Qatar Financial Centre"
                        },
                        {
                            "text": "Bahrain's Central Bank and Financial Institutions Law places regulated financial services under CBB licensing and supervision. Confirm the buyer's licence category and applicable current Rulebook volume before defining approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:BH-CBB"
                            ],
                            "jurisdictions": [
                                "BH"
                            ],
                            "applies_when": "Financial services regulated by the Central Bank of Bahrain"
                        },
                        {
                            "text": "For an Oman institution supervised by the Central Bank of Oman, use the Banking Law issued by Royal Decree 2/2025 and applicable current instructions. Confirm whether the buyer is a bank, finance or leasing company, exchange business or payment provider.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-BANK"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Institution within Central Bank of Oman supervision"
                        },
                        {
                            "text": "Kuwait: the Central Bank of Kuwait lists its regulated entities as banks, finance companies, investment companies, exchange companies, credit information companies and electronic payment companies (EPSP, EMSP and EPSO).",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-CBK-ENTITIES"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "For entities within CBK supervision; confirm the buyer's own category."
                        },
                        {
                            "text": "Kenya: the Central Bank of Kenya regulates and supervises payment systems and payment service providers under the National Payment System Act 2011 and the National Payment System Regulations 2014; mobile money transfer operators are authorised as payment service providers, and the CBK publishes a directory of authorised providers. Check whether the buyer, or the seller's own product, needs CBK authorisation.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:KE-CBK-NPS"
                            ],
                            "jurisdictions": [
                                "KE"
                            ],
                            "applies_when": "Payments, wallets or money transfer in Kenya."
                        },
                        {
                            "text": "Morocco: Bank Al-Maghrib licenses credit institutions and payment institutions under Law 103-12; its wali circulars set the conditions, including Circular 7/W/2016 on payment services (amended in 2022 and on 20 December 2024) and Circular 5/W/2015 on the documents for an approval application.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:MA-BAM-AGREMENT"
                            ],
                            "jurisdictions": [
                                "MA"
                            ],
                            "applies_when": "Payments or lending in Morocco."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [
                        {
                            "text": "Saudi Arabia: retail billing workflows must distinguish invoice generation from ZATCA integration waves; confirm the taxpayer notice before promising readiness.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-INVOICE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Taxpayers and invoices in scope, subject to applicable phase and exclusions."
                        }
                    ],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "UAE: map the industry billing workflow to the FTA electronic invoicing timetable for the actual entity and transaction.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-INVOICE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Phased regime; this does not establish a universal immediate deadline."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Qatar: find a primary source for vertical SaaS",
                    "Bahrain: find a primary source for vertical SaaS",
                    "Oman: find a primary source for vertical SaaS",
                    "Kuwait: find a primary source for vertical SaaS"
                ]
            },
            {
                "vertical_id": "ai-native",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Saudi Arabia: SDAIA ethics guidance calls for the system owner and relevant stakeholders to accept the model after validation before production use.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-AI-ETHICS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "AI Ethics Principles guidance; actual contractual authority remains buyer specific."
                        }
                    ],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: demonstrate traceable decisions, privacy assessment and monitoring against the intended use case and the SDAIA principles.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-AI-ETHICS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Evidence suggested from the framework, not a statutory approval certificate."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "United Arab Emirates: find a primary source for AI native",
                    "Qatar: find a primary source for AI native",
                    "Bahrain: find a primary source for AI native",
                    "Oman: find a primary source for AI native",
                    "Kuwait: find a primary source for AI native"
                ]
            },
            {
                "vertical_id": "ites",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "UAE: Article 8 of the federal personal data law describes processor work under controller instructions and a defined processing contract.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-PDPL"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "First confirm Article 2 exclusions, entity regime and applicable executive instruments."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "Saudi Arabia: find a primary source for ITeS",
                    "Qatar: find a primary source for ITeS",
                    "Bahrain: find a primary source for ITeS",
                    "Oman: find a primary source for ITeS",
                    "Kuwait: find a primary source for ITeS"
                ]
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "UAE: TDRA issues licences for public telecommunications networks and services under the Telecommunications Law. Distinguish operating the service from supplying an operator.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-TELECOM"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For activities requiring TDRA authorisation, not every telecom software supplier."
                        },
                        {
                            "text": "Saudi Arabia's Telecommunications and Information Technology Bylaw gives CST service classification and authorisation responsibilities. Confirm the required licence, registration or permit for the actual service and which entity holds it.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-TELECOM"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Telecommunications or information technology activity within CST's regulatory scope"
                        },
                        {
                            "text": "Qatar: the Communications Regulatory Authority, established by Emiri Decree 42 of 2014, regulates telecommunications and ICT, the postal sector and access to digital media, and issues licences.",
                            "kind": "legal",
                            "source_ids": [
                                "I:QA-CRA"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "For licensed telecommunications activity; a software supplier is not a licensee by default."
                        },
                        {
                            "text": "Bahrain: Legislative Decree 48 of 2002 promulgating the Telecommunications Law, amended by Decrees 38 of 2017 and 18 of 2023, sets the sector framework and the duties of the minister and the Telecommunications Regulatory Authority.",
                            "kind": "legal",
                            "source_ids": [
                                "I:BH-TELECOM-LAW"
                            ],
                            "jurisdictions": [
                                "BH"
                            ],
                            "applies_when": "The ministry lists the law text in Arabic only; check licence terms with the TRA."
                        },
                        {
                            "text": "Oman: the Telecommunications Regulatory Authority publishes the list of licensed and authorised companies and regulates spectrum, type approval and number portability.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-TRA"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "For telecommunications providers and equipment within TRA remit."
                        },
                        {
                            "text": "Kuwait: CITRA handles operator licensing, spectrum and numbering, and the .kw domain.",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-CITRA"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "For providers within CITRA remit."
                        },
                        {
                            "text": "Nigeria: the NCC issues Class and Individual licences through its e-services Licensing Application Management System. Value added content services on short codes need an agreement with a licensed VAS aggregator, or CBN approval for mobile money services.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:NG-NCC-LICENCE"
                            ],
                            "jurisdictions": [
                                "NG"
                            ],
                            "applies_when": "Telecom or messaging services offered in Nigeria."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Saudi Arabia: NCA publishes Essential Cybersecurity Controls ECC 2 2024. Ask the buyer which entity and system scope applies before mapping the proposed controls.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For an entity and system within the controls' scope. This note does not claim every private buyer is subject to every NCA control."
                        },
                        {
                            "text": "Saudi Arabia: NCA has a dedicated managed SOC licensing framework. Check it separately from general cybersecurity provider registration and any proposed wider licensing framework.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-MSOC-FRAMEWORK"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Managed SOC services in the framework; no claim that a consultation draft is current law."
                        },
                        {
                            "text": "Oman: security assessment and managed security accreditation transferred from MTCIT to the Cyber Defence Centre. Check current CDC procedures.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-CYBER-TRANSFER"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Services within the transferred accreditation programme."
                        },
                        {
                            "text": "Qatar: NCSA decides NISCF service accreditation. Confirm the relevant service module and required scope.",
                            "kind": "legal",
                            "source_ids": [
                                "I:QA-CYBER-ACCREDITATION"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "NISCF accreditation only; not a universal provider licence."
                        },
                        {
                            "text": "UAE: aeCERT, a service of the TDRA, provides threat and incident analysis, vulnerability assessments and awareness sessions for its constituents.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-AECERT"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For aeCERT constituents; this is a national service, not a vendor licence."
                        },
                        {
                            "text": "Bahrain: the National Cyber Security Center treats cybersecurity as a national priority for protecting critical national infrastructure and provides a channel for reporting cyber incidents.",
                            "kind": "legal",
                            "source_ids": [
                                "I:BH-NCSC"
                            ],
                            "jurisdictions": [
                                "BH"
                            ],
                            "applies_when": "Check whether the buyer operates critical national infrastructure."
                        },
                        {
                            "text": "Kuwait: CITRA states that it carries cybersecurity duties at the national level, in line with the National Cybersecurity Strategy.",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-CITRA-CYBER"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "The strategy CITRA lists is the 2017 to 2020 edition; confirm the current instrument."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC 1-6-3 requires secure development, tested integration and prelaunch hardening.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope only."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "United Arab Emirates: find a primary source for software",
                    "Qatar: find a primary source for software",
                    "Bahrain: find a primary source for software",
                    "Oman: find a primary source for software",
                    "Kuwait: find a primary source for software"
                ]
            },
            {
                "vertical_id": "saas",
                "status": "waiting_for_source",
                "inherits_from": "defaults",
                "inheritance_note": "Apply only notes for the named jurisdiction and activity. Specific means sourced differences exist; it does not mean every listed country is covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Saudi Arabia: CST's Cloud Computing Service Provisioning Regulations replace the older Cloud Computing Regulatory Framework. Check whether the offered service is within that regime.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-CLOUD"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Only if the actual service is covered by the cloud regulations; do not infer registration solely from the SaaS label."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": [
                    "United Arab Emirates: find a primary source for SaaS",
                    "Qatar: find a primary source for SaaS",
                    "Bahrain: find a primary source for SaaS",
                    "Oman: find a primary source for SaaS",
                    "Kuwait: find a primary source for SaaS"
                ]
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: tie customs workflow status to the importer or exporter and its authorised broker, preserving the delegation reference.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-CUSTOMS-AUTH"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Suggested visibility evidence derived from the customs delegation workflow."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: preserve the seller shipping handoff to the importer and the broker authorisation scope and duration.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-CUSTOMS-AUTH"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Suggested customs evidence; shipping software is not itself a brokerage licence."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "UAE: a retail payment provider's board or designated board committee is responsible for technology risk governance. Confirm the separate contract approval delegation.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-PAY-TECH"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Retail payment provider within Article 13, not every payment related software vendor."
                        },
                        {
                            "text": "Saudi Arabia: payment licensees require SAMA non-objection for outsourcing material functions. Senior position holders retain compliance responsibility; identify the internal delegated signatory.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-PAY-IMPLEMENTING"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "A payment licensee and material function under Article 27."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "UAE: the CBUAE law lists payment, stored value and related licensed financial activities. Map the money flow and provider role before selecting the licensing route.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CBUAE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For activities within Article 61 and applicable regulations, subject to financial free zone scope."
                        },
                        {
                            "text": "Saudi Arabia: Article 7 of the Law of Payments and Payment Services assigns payment oversight and licensing powers to SAMA. Identify the operator or provider role.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For payment systems and services in the law's scope."
                        },
                        {
                            "text": "Kuwait electronic payment providers are subject to CBK's Instructions for Regulating the Electronic Payment of Funds under Law No. 20 of 2014. Confirm the licence category and the required governance, security and continuity evidence for the proposed service.",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "Electronic payment activity within CBK's instructions"
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "UAE: Article 14 requires in-scope retail payment personal and payment data to be stored in the UAE; collection must be necessary for the service and supported by explicit user consent.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-PAY-DATA"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Retail Payment Services and Card Schemes Regulation scope only."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "UAE: show the payment data storage map, consent flow, technology risk controls and independent technology audit coverage for the regulated service.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-PAY-DATA",
                                "I:AE-PAY-TECH"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Evidence derived from Articles 13 and 14; separate service authorisation remains necessary."
                        },
                        {
                            "text": "Saudi Arabia: demonstrate the outsourced function's materiality, continued internal control, continuity and SAMA supervisory access without transferring the licensee's responsibilities.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-PAY-IMPLEMENTING"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Evidence derived from Article 27 for payment licensee outsourcing."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "UAE: material bank outsourcing needs CBUAE non-objection supported by board or board committee approval and agreement from internal audit and compliance.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-BANK-APPROVAL"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "A material business activity outsourced by a bank within the CBUAE standards."
                        },
                        {
                            "text": "Saudi Arabia: bank material outsourcing involves board, delegated authority or board committee approval and SAMA written non-objection.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Material outsourcing by a bank within SAMA's rules."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "UAE: identify the CBUAE licensed banking activity and the bank's permission before reviewing a core banking deployment. DIFC and ADGM need their own regulatory assessment.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CBUAE",
                                "I:AE-DFSA",
                                "I:AE-FSRA"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Bank activity within the relevant jurisdiction; no automatic software vendor licence."
                        },
                        {
                            "text": "Saudi Arabia: Banking Control Law Article 3 routes a bank licence application through SAMA for its review and recommendation to the statutory licensing authority.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-BANK-LICENCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Banking business in the law's scope; confirm the current application procedure with SAMA."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "UAE: CBUAE bank outsourcing rules protect data ownership and access. Sharing customer confidential data abroad requires Central Bank approval, prior written customer consent and acknowledgement of possible foreign legal access.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "A bank outsourcing arrangement within the rule, including its overseas sharing conditions."
                        },
                        {
                            "text": "Saudi Arabia: bank outsourcing must safeguard customer and financial confidentiality and provide controlled data retrieval or destruction on termination.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Bank outsourcing; overseas arrangements have additional SAMA review conditions."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "UAE: prepare the materiality and risk assessments, provider diligence, approval evidence and audit access terms for the bank's non-objection submission.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-BANK-APPROVAL",
                                "I:AE-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Procurement evidence for CBUAE material bank outsourcing."
                        },
                        {
                            "text": "Saudi Arabia: give the bank a business case, provider diligence, continuity and exit evidence, and audit access terms for its outsourcing assessment.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-BANK-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Evidence derived from SAMA bank outsourcing rules."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Saudi Arabia: SAMA's finance company compliance and internal audit principles address board and executive responsibilities. Ask the finance company to name its accountable reviewers.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-FINANCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For finance and real estate refinance companies within the named principles."
                        },
                        {
                            "text": "Saudi Arabia: a finance company needs a board approved outsourcing policy and SAMA non-objection for material outsourcing. Confirm the internal approval delegation in that policy.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-FIN-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "A licensed finance company under the Finance Companies Control Law."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "UAE: credit and funding facilities are licensed activities under the CBUAE law. Confirm the lender's entity and jurisdiction before choosing the approval path.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CBUAE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For activities within the federal law; do not apply this as a licence requirement for all lending software."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Saudi Arabia: finance company outsourcing must safeguard consumer confidentiality and arrange return or destruction at exit, subject to regulatory retention duties.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-FIN-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Finance company consumer data handled by an external provider."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: prepare provider licence and capability checks, materiality assessment, data safeguards, audit access and continuity terms for the finance company's review.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-FIN-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Evidence derived from SAMA's finance company outsourcing rules."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "UAE: Federal Decree Laws 32 and 33 of 2025, effective 1 January 2026, renamed the Securities and Commodities Authority as the Capital Market Authority. Confirm whether the activity is under this federal regime or a financial free zone regulator.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CMA",
                                "I:AE-CMA-LAW"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For UAE capital market activities in the federal authority's remit; separate DIFC and ADGM scope must be checked."
                        },
                        {
                            "text": "Saudi Arabia: the Capital Market Authority regulates securities activities under the Capital Market Law. Identify the investment service and entity before selecting obligations.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-CMA"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For Saudi capital market activity. This is the Saudi authority."
                        },
                        {
                            "text": "In Oman, the Financial Services Authority established under Royal Decree 20/2024 regulates capital markets. Confirm the entity's authorised activity and applicable sector rules.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-FSA"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Capital market activity within the Oman FSA remit"
                        },
                        {
                            "text": "For Kuwait securities activity, check the Capital Markets Authority framework under Law No. 7 of 2010 and its current amendments. Confirm the specific advisory, dealing or management activity before choosing the review requirements.",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-CMA"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "Securities activity within Kuwait CMA's remit"
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "UAE: the FTA electronic invoicing timetable depends on the entity and transaction. Expense software should preserve evidence of the applicable phase.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-INVOICE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Phased electronic invoicing scope, separate from any payment service authorisation."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: preserve the supplier invoice and taxpayer phase evidence in the expense workflow; ZATCA generation and integration requirements are different.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-INVOICE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Invoices and taxpayers within the electronic invoicing rules; no automatic deduction entitlement."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "UAE: material insurer outsourcing needs board or board risk/audit committee approval under a board approved policy.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-INS-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Insurance companies within CBUAE risk management and internal control standards."
                        },
                        {
                            "text": "Saudi Arabia: the Insurance Authority has a no-objection route for outsourcing licensed companies' key functions. Confirm the insurer's internal signatory separately.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-INS-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Proposed outsourcing of a key function; the service page does not name an internal purchase approver."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "UAE: the CBUAE law includes insurance and reinsurance activities. Establish whether the insurer is under the federal regime or a financial free zone regime.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-CBUAE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "For the insurance activity and entity in scope; separate DIFC and ADGM conditions remain conditional."
                        },
                        {
                            "text": "Saudi Arabia: the Insurance Authority is the insurance regulator and sets insurance licensing requirements. Use the insurer or intermediary's current regulatory category.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-INSURANCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "For insurance activity in Saudi Arabia within the Authority's remit."
                        },
                        {
                            "text": "In Oman, the Financial Services Authority established under Royal Decree 20/2024 regulates the insurance sector. Confirm the entity's authorised activity and applicable sector rules.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-FSA"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Insurance activity within the Oman FSA remit"
                        },
                        {
                            "text": "Kuwait's Insurance Regulatory Unit supervises insurance under Law No. 125 of 2019 and its executive bylaws. Confirm the insurer, intermediary or service role before defining approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:KW-INSURANCE"
                            ],
                            "jurisdictions": [
                                "KW"
                            ],
                            "applies_when": "Insurance activity within Kuwait Insurance Regulatory Unit's remit"
                        },
                        {
                            "text": "Saudi Arabia: the Insurance Authority provides distinct licence applications for insurers, foreign branches, intermediaries, aggregators and service providers. Choose the form for the actual activity.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-INS-LICENCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Insurance activity within the Insurance Authority regime."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "UAE: the insurer's outsourcing contract must preserve data ownership, access and confidentiality, including subcontractors and data return or destruction at exit.",
                            "kind": "legal",
                            "source_ids": [
                                "I:AE-INS-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "An outsourcing arrangement in the CBUAE insurance company standards."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "UAE: demonstrate policyholder access controls, subcontractor safeguards and end of contract data handling, and provide the outsourcing register and approval evidence.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-INS-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Evidence derived from CBUAE insurance outsourcing standards; does not demonstrate underwriting performance."
                        },
                        {
                            "text": "Saudi Arabia: establish the insurer's licence category and whether the proposed function needs the Insurance Authority outsourcing no-objection before finalising the evidence request.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-INS-LICENCE",
                                "I:SA-INS-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Scoping step only; detailed data and outsourcing evidence remains pending."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "UAE: demonstrate the TDRA licensed entity and public telecom service scope; a supplier contract does not itself grant the right to operate.",
                            "kind": "operating",
                            "source_ids": [
                                "I:AE-TELECOM"
                            ],
                            "jurisdictions": [
                                "AE"
                            ],
                            "applies_when": "Public telecom networks and services within the law."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Saudi Arabia: CST decision 484/1443 establishes a separate SMS service framework covering promotional, informational and response messages. Classify the service before checking its conditions.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-SMS-RULES"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "SMS service scope; detailed current conditions require review."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Oman: cloud hosting regulation transferred to TRA. Distinguish hosting from supplying a security tool.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-CYBER-TRANSFER"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Cloud hosting service; no blanket licensing claim for security software."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: identify whether the cloud service is within CST provisioning regulations before mapping its security evidence.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-CLOUD"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Cloud provider activity; exact registration and customer scope require review."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires controlled privileges and periodic access review.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-2."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires phishing protection and email domain validation.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-4."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires an approved, periodically reviewed awareness programme.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 1-10."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires external web application security controls.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-15."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC testing scope includes externally provided smartphone applications.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-11."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Saudi Arabia: MSOC subcontracting requires a written NCA request and approval before work starts; the main provider retains its obligations.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-MSOC-FRAMEWORK"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Subcontracted managed SOC services under section 7; not a blanket rule for all vendor purchases."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Saudi Arabia: use NCA RFMSOC 1 2024 to establish the managed SOC service licence. A general provider registration is not evidence of that licence.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-MSOC-FRAMEWORK"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Managed SOC services within this framework; exact tier and customer category must be checked."
                        },
                        {
                            "text": "Oman: CDC now handles security service accreditation; an old MTCIT listing does not establish the current route.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-CYBER-TRANSFER"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Security assessment or managed security service within the programme; current scope remains pending."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Saudi Arabia: the MSOC framework requires compliance with applicable NCA controls, including Data Cybersecurity Controls. Establish the applicable data and system scope.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-MSOC-FRAMEWORK"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Section 6.23; no unverified hosting location requirement asserted."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: present the applicable control compliance evidence and any NCA subcontracting approval with the service licence.",
                            "kind": "operating",
                            "source_ids": [
                                "I:SA-MSOC-FRAMEWORK"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Assurance evidence derived from RFMSOC; tier, staffing and customer approval details remain pending."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires malware protection and patch management.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-3."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Qatar: NCSA makes accreditation decisions; the applicant documents governance and delivery responsibilities. Buyer purchase authority remains separate.",
                            "kind": "operating",
                            "source_ids": [
                                "I:QA-CYBER-ACCREDITATION"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "NISCF application for the relevant service module."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Oman: CDC now handles security service accreditation; an old MTCIT listing does not establish the current route.",
                            "kind": "legal",
                            "source_ids": [
                                "I:OM-CYBER-TRANSFER"
                            ],
                            "jurisdictions": [
                                "OM"
                            ],
                            "applies_when": "Security assessment or managed security service within the programme; current scope remains pending."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Qatar: demonstrate legal operating status, staff capability, risk management, subcontractor oversight and delivery methods for the requested accreditation scope.",
                            "kind": "operating",
                            "source_ids": [
                                "I:QA-CYBER-ACCREDITATION"
                            ],
                            "jurisdictions": [
                                "QA"
                            ],
                            "applies_when": "NISCF policy application evidence; penetration testing module details remain pending."
                        },
                        {
                            "text": "Saudi Arabia: ECC requires periodic testing of externally provided services.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-11."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Apply sourced subtype additions only to the named country and activity; retain applicable parent notes. Other countries are not implied covered.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Saudi Arabia: ECC requires vulnerability classification and risk based remediation.",
                            "kind": "legal",
                            "source_ids": [
                                "I:SA-ECC-CONTROLS"
                            ],
                            "jurisdictions": [
                                "SA"
                            ],
                            "applies_when": "Government, government affiliated or private CNI entity within ECC scope; control 2-10."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Use the jurisdiction filtered vertical context. No separate subtype override is established in this bounded draft; remaining subtype depth is outside the final owner scope, not proof that no local difference exists.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    },
    {
        "schema_version": "1.0.0",
        "region_id": "uk",
        "region_name": "UK",
        "review_status": "draft",
        "updated_at": "2026-11-03",
        "scope_note": "United Kingdom only. Check the relevant UK nation for devolved procurement and transport rules. Country selection does not establish that a buyer or product is regulated. Draft for owner review. Final owner scope permits remaining subtypes to inherit. Specific means a sourced addition for the named country and activity, not complete country coverage. Pending topics retain narrower research gaps.",
        "reader_hints": {
            "aliases": [
                "UK",
                "United Kingdom"
            ],
            "countries": [
                {
                    "code": "GB",
                    "name": "United Kingdom",
                    "aliases": [
                        "UK",
                        "United Kingdom",
                        "Britain",
                        "Great Britain",
                        "England",
                        "Scotland",
                        "Wales",
                        "Northern Ireland"
                    ],
                    "cities": [
                        "London",
                        "Manchester",
                        "Birmingham",
                        "Edinburgh",
                        "Cardiff",
                        "Belfast"
                    ],
                    "currencies": [
                        "GBP",
                        "pound sterling"
                    ],
                    "regulators": [
                        "Financial Conduct Authority",
                        "Prudential Regulation Authority",
                        "Ofcom",
                        "Information Commissioner's Office"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Who owns the budget, accepts the operational risk and approves the handling of personal data for this UK purchase?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "Is this a public tender, a framework purchase or a private contract, and what are the agreed invoice currency, acceptance steps and payment terms?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ],
            "data_privacy": [
                {
                    "text": "For UK GDPR processing on a controller's behalf, prepare the Article 28 contract, subprocessor approvals and data return or deletion terms before exchanging personal data.",
                    "kind": "legal",
                    "source_ids": [
                        "J:UK-ICO-CONTRACT"
                    ],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": "Where UK GDPR applies and the supplier is a processor; first establish the parties' actual roles."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which language and terminology does the buying team require for the proposal, training and support?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "What buyer approved evidence and acceptance test will show that this purchase solves the stated problem?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which unresolved issue could stop approval: security, implementation effort, accountability, contract terms or proof of value?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who must agree the pilot scope, success criteria and route to a paid contract before work starts?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [
                        "GB"
                    ],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For a covered road transport operation, demonstrate how scheduling and record exports help the operator meet the drivers' hours and tachograph duties described by DVSA.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-DVSA-HOURS"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Confirm vehicle, route and exemptions first. The cited guidance must not be assumed to establish Northern Ireland requirements."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "FCA SYSC outsourcing requirements vary by firm and function. Classify the arrangement with the regulated buyer; a standard software purchase is not automatically outsourcing.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For UK firms within the relevant FCA rules; test the service against the applicable outsourcing definition."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Where the service is outsourced, show the buyer its dependencies, security controls and exit approach. The regulated firm retains responsibility for managing third party risk.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-OUTSOURCE"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For arrangements within the buyer's applicable FCA outsourcing and risk management obligations."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Screen the industry workflow for high risk under UK GDPR Article 35. Where required, complete the buyer's DPIA and identify mitigations before processing.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-DPIA"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For likely high risk processing; a sector software label alone does not trigger a DPIA."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ai-native",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Use the ICO AI guidance to examine risks to individuals when UK personal data enters an AI workflow. Distinguish legal duties from recommended practice; the guidance is under review and is not a statutory code.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-ICO-AI"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For AI processing within UK data protection scope; verify current guidance before relying on a particular automated decision rule."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ites",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Outsourced processing staff must be subject to confidentiality duties, with equivalent Article 28 obligations for subprocessors. Document service team access to customer records.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PROCESSOR-TERMS"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For a UK GDPR processor; assess international transfers separately."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Ofcom's General Conditions of Entitlement operate under the Communications Act 2003. Identify the network or service being supplied and the providers covered by each relevant condition.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-OFCOM-GC"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For provision of UK electronic communications networks or services; supplying software to an operator does not by itself establish provider status."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [
                        {
                            "text": "For a qualifying public contract, map the tender's security evidence to PPN 014. It allows Cyber Essentials, Cyber Essentials Plus or equivalent controls; it does not impose certification on every UK purchase. PPN 014 also states that ISO27001 certification does not automatically conform to Cyber Essentials.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CABINET-CYBER"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only for the bodies and contract risks identified in PPN 014. Confirm the actual tender and procurement commencement date."
                        }
                    ],
                    "data_privacy": [
                        {
                            "text": "UK: the NCSC and the ICO jointly developed GDPR security outcomes that represent appropriate technical security measures under UK GDPR, grouped as manage security risk, protect personal data against cyber attack, detect security events and minimise the impact.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-NCSC-GDPR-OUTCOMES"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For personal data processed by the buyer or by the vendor on its behalf; outcomes guide, not a certification."
                        },
                        {
                            "text": "UK: under UK GDPR Article 33, a controller notifies the Information Commissioner of a personal data breach without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to individuals.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-GDPR-ART33"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For controllers within UK GDPR; a processor must tell the controller without undue delay."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "The voluntary Software Security Code calls for a senior responsible owner and evidence of secure development, build protection, vulnerability handling and customer communication.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-SOFTWARE-CODE"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Recommended software assurance, not universal legal certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "UK vertical context supplements the defaults. Apply only notes for the named activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For hosted SaaS acting as a UK GDPR processor, provide subprocessor authorisation, assistance commitments and an effective end of contract data return or deletion process.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PROCESSOR-TERMS"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For the actual processor service; lawful retention and the controller's choice govern exit."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "For safeguarding, CASS 15.2.4 assigns oversight to a director or sufficiently senior manager reporting to the governing body.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CASS15"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only for a safeguarding institution subject to CASS 15; identify the actual appointed person."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Separate payment services from electronic money issuance. The FCA explains authorisation and registration under the Payment Services Regulations 2017 and Electronic Money Regulations 2011, with exclusions and existing provider exceptions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Where the firm's own activities fall within UK payment or electronic money regulation; an API supplier is not automatically a regulated provider."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "The FCA payment institution application requires procedures for sensitive payment data and incident reporting. Demonstrate these controls for the proposed payment workflow.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PI-APPLY"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For the relevant payment institution application and service, alongside UK GDPR where personal data is processed."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate the safeguarding reconciliation, recorded reconciliation point and exception resolution under CASS 15.8.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CASS15"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For covered safeguarding institutions; apply the relevant reconciliation day and insolvency provisions."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Under PRA SS2/21, identify the senior manager assigned outsourcing responsibility and the owner authorised to sign off continuity and exit plans.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PRA-SS221"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For a bank and arrangement within the statement's scope; the vendor does not acquire the bank's accountability."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "A new UK bank applies to the Prudential Regulation Authority. Establish whether the prospect is the regulated institution or its technology supplier before assigning banking approval work.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PRA-AUTH"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Where the activity involves establishing a bank; this is not a licence requirement for ordinary core banking software supply."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "For material core banking outsourcing, SS2/21 expects data classification and agreed availability, confidentiality and integrity controls.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PRA-SS221"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Where the agreement transfers data; assess processing locations and access risks."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show a tested core banking continuity plan and a documented stressed exit, including recoverable data and measurable success criteria.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PRA-SS221"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For material outsourcing under SS2/21 Chapter 10, with proportionate testing."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "CONC 5.2A.33 requires written creditworthiness policies to be approved by the governing body or senior personnel, except for a sole trader.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CONC52A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For the covered lender's creditworthiness policies, not every individual loan or technology purchase."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Consumer lending permissions and CONC 5.2A govern the covered creditworthiness assessment. Separate credit risk from affordability risk.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-CREDIT",
                                "J:UK-CONC52A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For regulated consumer credit lending within CONC 5.2A, after checking exclusions."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Demonstrate what customer and credit reference information supports the assessment and why it is sufficient and proportionate under CONC 5.2A.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CONC52A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For covered lending decisions; lawful processing and processor contracts still require a separate UK GDPR check."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For regulated consumer lending, the FCA expects evidence showing how credit risk, affordability and customers in financial difficulty are handled. Demonstrate the relevant decision and escalation workflow.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-CREDIT"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For consumer credit activities within the FCA's authorisation scope; do not extend automatically to all commercial credit or software vendors."
                        },
                        {
                            "text": "Show how the assessment records both repayment risk and customer affordability, and how policy changes reach the approving body.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-CONC52A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For the applicable CONC assessment; do not infer the same workflow for exempt lending."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "The investment firm remains responsible for suitability when its recommendation or portfolio decision uses an automated system. Identify its accountable service approver.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-COBS9A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For advice or portfolio management subject to COBS 9A, not every execution only service."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Use the FCA application category for the actual consumer investment activity, such as financial advice, wealth management, stockbroking or operating an investment platform.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-WEALTH"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Where the firm's own UK investment activity requires authorisation; a software product label does not determine permission."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "COBS 9A requires sufficient, reliable client information about investment objectives, financial circumstances and relevant knowledge and experience.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-COBS9A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For the service's suitability assessment; retain UK GDPR role and access controls."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate a suitability decision with reliable inputs, visible profiling limitations and evidence that ongoing client information stays current.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-COBS9A"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For advice or portfolio management within COBS 9A; match the actual service and client."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "The employer owns the HMRC expense checking system. Identify its delegated payment approver and demonstrate the controls for bespoke subsistence claims.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-HMRC-CHECK"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For bespoke or industry wide rates; benchmark scale rates have a different checking rule."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "If an expense product also executes payments or issues electronic money, assess those activities against the Payment Services Regulations 2017 or Electronic Money Regulations 2011 before promising a regulated service.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-FCA-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only where the actual service includes an in scope payment or electronic money activity; expense record keeping alone does not establish that scope."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Restrict employee expense records to authorised users and preserve accuracy and recoverability under the ICO employment records guidance.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-ICO-EMPLOYMENT"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For personal employment records in UK GDPR scope, not a mandate that every buyer use an identical approval hierarchy."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate an expense trail linking date, purpose, amount and employee contribution to the employer's year end reporting evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-HMRC-EXPENSE"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For employer expenses and benefits reported to HMRC."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "For insurance manufacture, PROD 4.2.9 makes the manufacturer's governing body responsible for endorsing and reviewing the product approval process.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PROD42"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only where the firm has the relevant manufacturing responsibility, including applicable lead firm arrangements."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Distinguish an insurer from an insurance intermediary. New insurers apply to the Prudential Regulation Authority; the FCA lists a separate authorisation route for general insurance intermediaries.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PRA-AUTH",
                                "J:UK-FCA-WEALTH"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For authorisation of the relevant UK insurance business; do not treat an insurer's software supplier as the insurer."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "When underwriting or claims use health data, establish an Article 6 lawful basis and an Article 9 condition, plus applicable Data Protection Act conditions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-ICO-SPECIAL"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only for special category processing; ordinary financial data is not automatically special category data."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show the insurance product approval record, target market review and corrective action history that PROD 4.2 requires to be documented for audit.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-PROD42"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For insurance manufacturers and products within PROD 4.2."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "specific",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For UK PAYE payroll, demonstrate the Full Payment Submission sent to HM Revenue and Customs on or before payday, with a controlled correction process.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-HMRC-PAYROLL"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "For employers reporting PAYE payroll; check permitted reporting exceptions for the actual circumstances."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For a covered UK voice service, test emergency access and caller location handling against Ofcom General Condition A3 rather than presenting ordinary call availability as sufficient.",
                            "kind": "legal",
                            "source_ids": [
                                "J:UK-OFCOM-GC"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Only for providers and services within the condition's scope; confirm the service classification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show how customer environments are separated, how administration is controlled and which audit records the cloud service exposes. NCSC principles guide assurance; a self declaration is not proof of implementation.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-CLOUD"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show joiner, mover and leaver controls, privileged access restrictions and proportionate authentication. Include evidence that access is removed when duties or employment change.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-IDENTITY"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate anti-spoofing, filtering, staff reporting and incident response together. NCSC treats phishing protection as layers; training completion alone does not establish email security.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-EMAIL"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Make training relevant to employees' work and use feedback to improve it. Include a practical route to report suspicious activity without blame.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-TRAINING"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show secure development rules, code review, protected build credentials and separation of production from development. Match assurance to the data the application handles.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-APPSEC"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For applications handling OFFICIAL data, show secure local storage, protected transmission and server enforced authorisation. Review what exposure to other applications or a compromised device means.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-MOBILE"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "NCSC guidance for applications handling OFFICIAL data; not a universal requirement for commercial apps."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Define what monitoring should detect, protect the logs and show how alerts reach an exercised response process. Collecting events alone does not demonstrate an effective monitoring service.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-SOC"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show hardened device configurations, restricted communication flows and containment between critical network components. Test recovery and the protection of administrative interfaces against the stated threat model.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-ENDPOINT"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Agree authorised targets, techniques and operational limits before testing. Track findings to remediation; a penetration test is a point in time assessment, not a permanent security guarantee.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-PENTEST"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Activity scoped additions supplement the UK vertical. Specific status does not assert complete UK depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Map scans to the asset inventory, including exposed application interfaces. Triage findings by exploitability and business impact, record mitigation and use manual testing where automated scans leave gaps.",
                            "kind": "operating",
                            "source_ids": [
                                "J:UK-NCSC-VULN"
                            ],
                            "jurisdictions": [
                                "GB"
                            ],
                            "applies_when": "Voluntary UK NCSC guidance; any contractual obligation needs separate confirmation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    },
    {
        "schema_version": "1.0.0",
        "region_id": "western-europe",
        "region_name": "Western Europe",
        "review_status": "draft",
        "updated_at": "2026-11-03",
        "scope_note": "This draft covers Austria, Belgium, France, Germany, Luxembourg, the Netherlands, Switzerland, Spain, Italy, Portugal, Greece, Finland, Sweden and Norway. The UK has its own file. This is a declared country scope, not a claim that all European markets are covered. EU provisions are attached only to the listed EU countries when that territorial scope is sourced. Norway is in the EEA, not the EU: an EU rule applies there only once it is incorporated into the EEA Agreement, so EU notes are not attached to Norway unless that is sourced. Switzerland and Norway receive separately sourced notes. No country is a regional default. Draft for owner review. Final owner scope permits remaining subtypes to inherit. Specific means a sourced addition for the named country and activity, not complete country coverage. Pending topics retain narrower research gaps.",
        "reader_hints": {
            "aliases": [
                "Western Europe"
            ],
            "countries": [
                {
                    "code": "AT",
                    "name": "Austria",
                    "aliases": [
                        "Austria",
                        "Österreich"
                    ],
                    "cities": [
                        "Vienna"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Finanzmarktaufsicht"
                    ]
                },
                {
                    "code": "BE",
                    "name": "Belgium",
                    "aliases": [
                        "Belgium",
                        "Belgique",
                        "België"
                    ],
                    "cities": [
                        "Brussels"
                    ],
                    "currencies": [],
                    "regulators": [
                        "National Bank of Belgium"
                    ]
                },
                {
                    "code": "FR",
                    "name": "France",
                    "aliases": [
                        "France"
                    ],
                    "cities": [
                        "Paris",
                        "Lyon"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Autorité de contrôle prudentiel et de résolution",
                        "Arcep"
                    ]
                },
                {
                    "code": "DE",
                    "name": "Germany",
                    "aliases": [
                        "Germany",
                        "Deutschland"
                    ],
                    "cities": [
                        "Berlin",
                        "Frankfurt",
                        "Munich"
                    ],
                    "currencies": [],
                    "regulators": [
                        "BaFin",
                        "Bundesnetzagentur"
                    ]
                },
                {
                    "code": "LU",
                    "name": "Luxembourg",
                    "aliases": [
                        "Luxembourg"
                    ],
                    "cities": [],
                    "currencies": [],
                    "regulators": [
                        "Commission de Surveillance du Secteur Financier"
                    ]
                },
                {
                    "code": "NL",
                    "name": "Netherlands",
                    "aliases": [
                        "Netherlands",
                        "Nederland"
                    ],
                    "cities": [
                        "Amsterdam",
                        "Rotterdam"
                    ],
                    "currencies": [],
                    "regulators": [
                        "De Nederlandsche Bank"
                    ]
                },
                {
                    "code": "CH",
                    "name": "Switzerland",
                    "aliases": [
                        "Switzerland",
                        "Schweiz",
                        "Suisse",
                        "Svizzera"
                    ],
                    "cities": [
                        "Zurich",
                        "Geneva",
                        "Bern"
                    ],
                    "currencies": [],
                    "regulators": [
                        "FINMA",
                        "Federal Data Protection and Information Commissioner"
                    ]
                },
                {
                    "code": "ES",
                    "name": "Spain",
                    "aliases": [
                        "Spain",
                        "España"
                    ],
                    "cities": [
                        "Madrid",
                        "Barcelona"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Banco de España",
                        "Agencia Española de Protección de Datos"
                    ]
                },
                {
                    "code": "IT",
                    "name": "Italy",
                    "aliases": [
                        "Italy",
                        "Italia"
                    ],
                    "cities": [
                        "Milan",
                        "Turin"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Banca d'Italia",
                        "Garante per la protezione dei dati personali"
                    ]
                },
                {
                    "code": "PT",
                    "name": "Portugal",
                    "aliases": [
                        "Portugal"
                    ],
                    "cities": [
                        "Lisbon"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Banco de Portugal",
                        "Comissão Nacional de Proteção de Dados"
                    ]
                },
                {
                    "code": "GR",
                    "name": "Greece",
                    "aliases": [
                        "Greece",
                        "Hellenic Republic"
                    ],
                    "cities": [
                        "Thessaloniki"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Bank of Greece",
                        "Hellenic Data Protection Authority"
                    ]
                },
                {
                    "code": "FI",
                    "name": "Finland",
                    "aliases": [
                        "Finland",
                        "Suomi"
                    ],
                    "cities": [
                        "Helsinki"
                    ],
                    "currencies": [],
                    "regulators": [
                        "Finanssivalvonta",
                        "Finnish Financial Supervisory Authority"
                    ]
                },
                {
                    "code": "SE",
                    "name": "Sweden",
                    "aliases": [
                        "Sweden",
                        "Sverige"
                    ],
                    "cities": [
                        "Stockholm",
                        "Gothenburg"
                    ],
                    "currencies": [
                        "SEK",
                        "Swedish krona"
                    ],
                    "regulators": [
                        "Swedish Financial Supervisory Authority",
                        "Swedish Authority for Privacy Protection"
                    ]
                },
                {
                    "code": "NO",
                    "name": "Norway",
                    "aliases": [
                        "Norway",
                        "Norge"
                    ],
                    "cities": [
                        "Oslo",
                        "Bergen"
                    ],
                    "currencies": [
                        "NOK",
                        "Norwegian krone"
                    ],
                    "regulators": [
                        "Financial Supervisory Authority of Norway",
                        "Norwegian Communications Authority"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Which country and legal entity will buy, and who approves the budget, operational risk and data processing?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "What tender or contracting route, invoice currency, acceptance process and payment terms has this buyer specified?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                },
                {
                    "text": "Italy: since 1 January 2019, invoices between parties resident or established in Italy, both B2B and B2C, must be electronic and sent through the Sistema di Interscambio. The Agenzia delle Entrate states that an invoice sent another way is treated as not issued.",
                    "kind": "legal",
                    "source_ids": [
                        "J:IT-EINVOICE"
                    ],
                    "jurisdictions": [
                        "IT"
                    ],
                    "applies_when": "For supplies between parties resident or established in Italy; check the exempt categories in the Agenzia delle Entrate guide."
                },
                {
                    "text": "Sweden: since 1 April 2019, suppliers must send invoices to public sector buyers as electronic invoices that follow the European standard, under Act 2018:1277.",
                    "kind": "legal",
                    "source_ids": [
                        "J:SE-EINVOICE"
                    ],
                    "jurisdictions": [
                        "SE"
                    ],
                    "applies_when": "For invoices arising from public procurement started on or after 1 April 2019; the parties may agree another standard by contract."
                },
                {
                    "text": "Norway: public buyers must require electronic invoices in an approved format such as EHF Billing 3.0 or PEPPOL BIS Billing 3.0, and may withhold payment until a compliant invoice arrives, under the regulation in force since 2 April 2019.",
                    "kind": "legal",
                    "source_ids": [
                        "J:NO-EINVOICE"
                    ],
                    "jurisdictions": [
                        "NO"
                    ],
                    "applies_when": "For procurements under the Norwegian public procurement act started after 2 April 2019."
                },
                {
                    "text": "Finland: since 1 April 2020, contracting entities and traders have a statutory right to receive invoices from another contracting entity or trader as European standard electronic invoices, under the Act on electronic invoicing (241/2019).",
                    "kind": "legal",
                    "source_ids": [
                        "J:FI-EINVOICE",
                        "J:FI-EINVOICE-GUIDE"
                    ],
                    "jurisdictions": [
                        "FI"
                    ],
                    "applies_when": "The State Treasury guide states the act applies to invoicing between a contracting entity and a trader with turnover above 10 000 euro; the right applies on request."
                }
            ],
            "data_privacy": [
                {
                    "text": "For the listed EU countries, establish controller and processor roles under the General Data Protection Regulation. Put the processing contract and written subprocessor authorisation in place before personal data is shared.",
                    "kind": "legal",
                    "source_ids": [
                        "J:EU-GDPR"
                    ],
                    "jurisdictions": [
                        "AT",
                        "BE",
                        "FR",
                        "DE",
                        "LU",
                        "NL",
                        "ES",
                        "IT",
                        "PT",
                        "GR",
                        "FI",
                        "SE"
                    ],
                    "applies_when": "Only for processing within GDPR territorial and material scope; determine the parties' roles for each processing purpose."
                },
                {
                    "text": "Switzerland: under Article 9 of the Federal Act on Data Protection, check processor instructions, confidentiality and security, and obtain controller approval before further outsourcing.",
                    "kind": "legal",
                    "source_ids": [
                        "J:CH-FADP"
                    ],
                    "jurisdictions": [
                        "CH"
                    ],
                    "applies_when": "For processing within Swiss FADP scope. Separately check the countries of processing and any cross border disclosure."
                },
                {
                    "text": "Spain: the Agencia Española de Protección de Datos (AEPD) is the national data protection authority and applies the national data protection law, the LOPDGDD, alongside the GDPR. Check its guidance for local requirements.",
                    "kind": "legal",
                    "source_ids": [
                        "J:ES-AEPD"
                    ],
                    "jurisdictions": [
                        "ES"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Spain."
                },
                {
                    "text": "Italy: the Garante per la protezione dei dati personali supervises the GDPR and the Personal Data Protection Code, Legislative Decree 196 of 2003 as amended by Legislative Decree 101 of 2018.",
                    "kind": "legal",
                    "source_ids": [
                        "J:IT-GARANTE"
                    ],
                    "jurisdictions": [
                        "IT"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Italy."
                },
                {
                    "text": "Portugal: the Comissão Nacional de Proteção de Dados (CNPD) is the national data protection authority. Check its guidance and the national law it lists, Lei n.º 58/2019, alongside the GDPR.",
                    "kind": "legal",
                    "source_ids": [
                        "J:PT-CNPD"
                    ],
                    "jurisdictions": [
                        "PT"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Portugal."
                },
                {
                    "text": "Greece: the Hellenic Data Protection Authority supervises the GDPR together with national Laws 4624/2019 and 3471/2006.",
                    "kind": "legal",
                    "source_ids": [
                        "J:GR-HDPA"
                    ],
                    "jurisdictions": [
                        "GR"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Greece; Law 3471/2006 concerns electronic communications privacy."
                },
                {
                    "text": "Sweden: the Swedish Authority for Privacy Protection (IMY) is the national privacy authority. Check its guidance alongside the GDPR.",
                    "kind": "legal",
                    "source_ids": [
                        "J:SE-IMY"
                    ],
                    "jurisdictions": [
                        "SE"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Sweden."
                },
                {
                    "text": "Norway is in the EEA, not the EU. The GDPR was incorporated into the EEA Agreement and has applied in Norway since 20 July 2018; Datatilsynet is the supervisory authority.",
                    "kind": "legal",
                    "source_ids": [
                        "J:NO-DATATILSYNET"
                    ],
                    "jurisdictions": [
                        "NO"
                    ],
                    "applies_when": "For personal data processing in Norway. Other EU rules in this file apply in Norway only once incorporated into the EEA Agreement; confirm that before relying on them."
                },
                {
                    "text": "Finland: the Office of the Data Protection Ombudsman is Finland's data protection authority, listed as such by the European Data Protection Board.",
                    "kind": "legal",
                    "source_ids": [
                        "J:EU-EDPB-MEMBERS"
                    ],
                    "jurisdictions": [
                        "FI"
                    ],
                    "applies_when": "For personal data processing within GDPR scope in Finland."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which language does each country's buying team require for the proposal, implementation, evidence and support?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "Which buyer approved workflow and acceptance test would demonstrate value in the named country?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which unresolved requirement could stop approval in this country, and whose evidence will settle it?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who owns the local pilot and the decision to proceed to a paid contract?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Switzerland: OTR 1 governs covered professional driver records. The competent cantonal authority determines applicability.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-ROAD"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Check vehicle, route and exemptions rather than importing EU scope."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "In the listed EU countries, test the road operator's workflow against Regulation (EC) No 561/2006, including the relevant vehicle and route scope and any national derogation.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-ROAD"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For covered road transport operations, not every logistics software workflow. Confirm the national exception rather than importing another country's."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "DORA requires the financial entity to assess ICT provider risk before contracting. Identify the buyer's accountable risk reviewer and supply evidence for that assessment.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For the covered entity's third party ICT risk process; this does not classify every supplier as a designated critical provider."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Switzerland: FINMA has different authorisation routes for banking, securities, insurance and asset management. Start with the actual financial activity and legal entity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FINMA"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Where Swiss financial market law requires a permit, registration or other authorisation; ordinary technology supply alone does not establish that requirement."
                        },
                        {
                            "text": "Italy: Banca d'Italia supervises banks and non bank intermediaries entered in its registers; since November 2014 this supervision sits within the Single Supervisory Mechanism.",
                            "kind": "legal",
                            "source_ids": [
                                "J:IT-BDI"
                            ],
                            "jurisdictions": [
                                "IT"
                            ],
                            "applies_when": "For banks and registered intermediaries; a software supplier is not a supervised intermediary by default."
                        },
                        {
                            "text": "Finland: the Finnish Financial Supervisory Authority (FIN-FSA) supervises credit, insurance and pension institutions and other supervised entities, including payment service providers and investment service providers.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FI-FINFSA"
                            ],
                            "jurisdictions": [
                                "FI"
                            ],
                            "applies_when": "For entities within FIN-FSA supervision; confirm the buyer's own authorisation."
                        },
                        {
                            "text": "Sweden: Finansinspektionen is the Swedish Financial Supervisory Authority, with supervision areas covering banking, payments, insurance and markets. Confirm the buyer's authorisation before mapping vendor duties.",
                            "kind": "legal",
                            "source_ids": [
                                "J:SE-FI"
                            ],
                            "jurisdictions": [
                                "SE"
                            ],
                            "applies_when": "For firms supervised by Finansinspektionen; technology supply alone does not create a supervised activity."
                        },
                        {
                            "text": "Norway: Finanstilsynet is the Financial Supervisory Authority of Norway. Confirm whether the buyer is a supervised entity before mapping vendor duties.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NO-FSA"
                            ],
                            "jurisdictions": [
                                "NO"
                            ],
                            "applies_when": "For entities under Finanstilsynet supervision; Norway applies EU financial rules only as incorporated into the EEA Agreement."
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "For an EU financial entity within Regulation (EU) 2022/2554, DORA, prepare the ICT service description, processing locations, subcontracting terms and exit evidence needed for the buyer's contract review.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For financial entities and ICT arrangements within DORA scope; identify whether a critical or important function is supported."
                        }
                    ],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Check the industry workflow against GDPR Article 35 and the national authority's DPIA list, including sensitive data, monitoring and significant automated decisions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DPIA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For likely high risk processing; sector label alone is insufficient."
                        },
                        {
                            "text": "Switzerland: for high risk industry processing, the Article 22 DPIA describes the workflow, risks to individuals and protective measures.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-DPIA"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Where likely high risk is established, not every software deployment."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ai-native",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Switzerland: the FADP applies to AI processing. FDPIC highlights transparency about purpose, functioning and data sources and a DPIA for high risk use.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-AI"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For AI using personal data in Swiss law scope, not EU AI Act applicability."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For the listed EU markets, classify the provider or deployer role under the AI Act and demonstrate the Article 50 transparency measures that apply to the actual system.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-AI"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For AI systems within the Act's scope. Check the relevant paragraph, exceptions and transition before stating a duty or date."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ites",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "For outsourced IT or business processing, establish whether the service follows customer instructions or decides its own purposes. GDPR roles and subprocessor permissions follow that activity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-GDPR"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For GDPR personal data processing; not every contractor is a processor."
                        },
                        {
                            "text": "Switzerland: outsourcing customer data retains the controller's Article 9 checks. Define service team access, instructions and onward outsourcing permissions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For outsourced personal data within Swiss FADP."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Germany: section 5 Telekommunikationsgesetz requires notification of covered public networks and publicly available services to Bundesnetzagentur. Number independent interpersonal telecommunications services are excluded from this notification.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-TKG"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For the actual provider and service within section 5; other obligations can still apply to excluded services."
                        },
                        {
                            "text": "France: Ordonnance n° 2021-650 removed the prior operator declaration under CPCE Article L.33-1. Arcep says operator status still follows the actual activity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-TELECOM"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For the prior declaration addressed by Arcep; this does not remove numbering, emergency access or other applicable duties."
                        },
                        {
                            "text": "Austria: section 6 Telekommunikationsgesetz 2021 requires the intended provision, change or cessation of a covered public network or communications service to be notified to RTR.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-TELECOM"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For networks or services within the notification scope; confirm the provider's actual role."
                        },
                        {
                            "text": "Belgium: the Electronic Communications Act of 13 June 2005 and Royal Decree of 7 March 2007 govern BIPT notification before operator activity. Number independent interpersonal services are excluded from this notification.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-TELECOM"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For covered Belgian operator activity; the notification exception does not establish exemption from all telecom duties."
                        },
                        {
                            "text": "Luxembourg: Article 15 of the Loi du 17 décembre 2021 requires an undertaking subject to general authorisation to notify the ILR before providing the covered electronic communications network or service.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-TELECOM"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "Confirm the actual network, service and general authorisation scope."
                        },
                        {
                            "text": "Netherlands: ACM's Telecommunicatiewet guidance requires notification for covered public electronic communications services, networks and associated facilities. Identify signal transport and the provider responsible to the customer.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-TELECOM"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For activities meeting ACM's stated provider criteria; content creation or ordinary hosting alone does not establish the same role."
                        },
                        {
                            "text": "Switzerland: under the Telecommunications Act, the Federal Office of Communications registers providers using the specified licensed radio frequencies or nationally managed addressing resources.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-TELECOM"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the resources and provider relationships identified by Swiss OFCOM. Providers without those resources are not automatically on this register; other duties can still apply."
                        },
                        {
                            "text": "Spain: the CNMC (Comisión Nacional de los Mercados y la Competencia) regulates telecommunications among its sectors. Confirm the operator's status with the CNMC before mapping obligations.",
                            "kind": "legal",
                            "source_ids": [
                                "J:ES-CNMC"
                            ],
                            "jurisdictions": [
                                "ES"
                            ],
                            "applies_when": "For telecom operators and services within CNMC remit; a software supplier is not an operator by default."
                        },
                        {
                            "text": "Italy: AGCOM, the Autorità per le Garanzie nelle Comunicazioni, regulates electronic communications, media, online platforms and postal services.",
                            "kind": "legal",
                            "source_ids": [
                                "J:IT-AGCOM"
                            ],
                            "jurisdictions": [
                                "IT"
                            ],
                            "applies_when": "For electronic communications providers within AGCOM remit."
                        },
                        {
                            "text": "Greece: EETT regulates, supervises and monitors electronic communications and postal services, and is designated as the national Digital Services Coordinator.",
                            "kind": "legal",
                            "source_ids": [
                                "J:GR-EETT"
                            ],
                            "jurisdictions": [
                                "GR"
                            ],
                            "applies_when": "For electronic communications and postal providers within EETT remit."
                        },
                        {
                            "text": "Finland: Traficom, the Finnish Transport and Communications Agency, handles licensing, registration and supervision for communications networks and radio licences.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FI-TRAFICOM"
                            ],
                            "jurisdictions": [
                                "FI"
                            ],
                            "applies_when": "For communications providers and radio users within Traficom remit."
                        },
                        {
                            "text": "Sweden: the Swedish Post and Telecom Authority (PTS) assigns numbering resources and radio licences for electronic communications.",
                            "kind": "legal",
                            "source_ids": [
                                "J:SE-PTS"
                            ],
                            "jurisdictions": [
                                "SE"
                            ],
                            "applies_when": "For providers that need numbering or radio licences; check other obligations separately."
                        },
                        {
                            "text": "Norway: Nkom, the Norwegian Communications Authority, supervises electronic communications and post. Providers of public electronic networks or services have a registration duty, and Nkom issues frequency licences and numbering resources.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NO-NKOM"
                            ],
                            "jurisdictions": [
                                "NO"
                            ],
                            "applies_when": "For the actual provider of public networks or services in Norway."
                        },
                        {
                            "text": "Portugal: the European Commission lists ANACOM as Portugal's national regulatory authority for telecommunications.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-TELECOM-NRAS"
                            ],
                            "jurisdictions": [
                                "PT"
                            ],
                            "applies_when": "For electronic communications providers within ANACOM remit."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "For an EU buyer, assess Directive (EU) 2022/2555, NIS2, through the named country's implementation and the buyer's entity category. The Commission's transposition tracker is not a substitute for the applicable national instrument.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-NIS2"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "Where NIS2 may cover the entity; do not assume a uniform national filing route or deadline."
                        },
                        {
                            "text": "Austria: the Netz- und Informationssystemsicherheitsgesetz 2026 (NISG 2026, BGBl. I Nr. 94/2025) implements NIS2 from 1 October 2026. The new Federal Office for Cybersecurity (Bundesamt für Cybersicherheit) supervises it, and covered entities must register by 1 January 2027.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-NISG",
                                "J:AT-BCS"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Belgium: the Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security (the NIS2 law) has applied since 18 October 2024.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-NIS2"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Germany: the act implementing NIS2 (BGBl. 2025 I Nr. 301) has applied since 6 December 2025. The BSI supervises the covered entities.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-NIS2"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "France: the bill transposing NIS2 (projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité) was still before the Assemblée nationale on 3 October 2026, and ANSSI states NIS2 applies in France only once the law and its decrees are promulgated. Not in force on the latest official record found.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-NIS2-BILL",
                                "J:FR-NIS2-ANSSI"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Netherlands: the Cyberbeveiligingswet (Cbw) implements NIS2 and has applied since 15 August 2026. Confirm the buyer's sector supervisor.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-CBW"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Luxembourg: the Law of 5 May 2026 on measures for a high common level of cybersecurity (NIS 2) has applied since 10 May 2026; the Institut Luxembourgeois de Régulation (ILR) is the competent authority.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-NIS2"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Italy: Legislative Decree 138 of 4 September 2024 transposes NIS2 and has applied since 16 October 2024. The Agenzia per la cybersicurezza nazionale (ACN) is the national competent NIS authority.",
                            "kind": "legal",
                            "source_ids": [
                                "J:IT-NIS2"
                            ],
                            "jurisdictions": [
                                "IT"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Greece: Law 5160/2024 (Government Gazette A 195, 27 November 2024) transposes NIS2. The National Cybersecurity Authority supervises and audits covered entities and acts as their incident response team.",
                            "kind": "legal",
                            "source_ids": [
                                "J:GR-NIS2"
                            ],
                            "jurisdictions": [
                                "GR"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Finland: the Cybersecurity Act (124/2025) brought the NIS2 obligations into force on 8 April 2025. Supervision is by sector authority; Traficom supervises several sectors, including managed service and managed security service providers.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FI-NIS2"
                            ],
                            "jurisdictions": [
                                "FI"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Sweden: the Cybersecurity Act (Cybersäkerhetslag 2025:1506) has applied since 15 January 2026 and replaced Act 2018:1174. The supervisory authorities are those the government designates.",
                            "kind": "legal",
                            "source_ids": [
                                "J:SE-NIS2"
                            ],
                            "jurisdictions": [
                                "SE"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Portugal: Decree-Law 125/2025 of 4 December 2025 transposes NIS2 and entered into force 120 days after publication. The Centro Nacional de Cibersegurança (CNCS) is the competent cybersecurity authority, alongside sector authorities where applicable.",
                            "kind": "legal",
                            "source_ids": [
                                "J:PT-NIS2"
                            ],
                            "jurisdictions": [
                                "PT"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Spain: on the latest official parliamentary record found (Cortes Generales, 15 December 2025), the NIS2 transposition was still a draft bill, the anteproyecto de Ley de Coordinación y Gobernanza de la Ciberseguridad approved by the Council of Ministers on 14 January 2025. Confirm its current status before citing national NIS2 duties.",
                            "kind": "legal",
                            "source_ids": [
                                "J:ES-NIS2-CORTES"
                            ],
                            "jurisdictions": [
                                "ES"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        },
                        {
                            "text": "Norway: the Digital Security Act (digitalsikkerhetsloven) and its regulation have applied since 1 October 2025. They implement the original NIS Directive, not NIS2. NSM supervises sectors that have no designated supervisor of their own.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NO-DSA"
                            ],
                            "jurisdictions": [
                                "NO"
                            ],
                            "applies_when": "For essential and important entities within the national law's scope; a cybersecurity supplier is not covered by default. Check the buyer's sector and size."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Switzerland: the Information Security Act and Cybersecurity Ordinance require reporting of qualifying cyberattacks by covered critical infrastructure operators. Show how detection evidence reaches the buyer's reporting owner.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-CYBER"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for covered entities and incidents after checking ordinance exemptions; a security supplier is not automatically the reporting entity."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "For manufacturers of products with digital elements in CRA scope, Article 14 reporting covers actively exploited vulnerabilities and severe security incidents from September 2026.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-CRA-REPORT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "Check product scope and exclusions; standalone SaaS and open source steward obligations are not automatically identical."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Switzerland: Article 7 makes the controller plan data protection and limit data through default settings. Demonstrate the relevant application settings.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-PRIVACY-DESIGN"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For FADP personal data processing; do not assign controller duties to a producer without that role."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Switzerland: hosted processors need controller approval for further outsourcing and must preserve instructions, confidentiality and security. Show the hosting and support subcontractor chain.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "FADP Article 9 scope; cross border disclosure needs a separate assessment."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For hosted SaaS in the listed EU countries, show the processor agreement, authorised subprocessor chain and controls enabling the controller's data protection duties.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-GDPR",
                                "J:EU-PRIVACY-DESIGN"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For GDPR processing on a controller's behalf; assess roles per purpose."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "DORA Article 5 assigns ICT risk framework approval and oversight to the financial entity's management body.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For DORA financial entities within Article 5, after checking exclusions and the simplified framework."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 applies to banks, insurers and selected financial institutions under FinIA. For an addressee, responsibility for outsourced functions stays with the institution, which must select, instruct and control the provider.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular; confirm the buyer's licence category."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Under Directive (EU) 2015/2366, PSD2, national authorities authorise payment institutions. Use the EBA register to locate the entity and then verify the national authorisation and services.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-PSD2"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For covered payment or electronic money institutions; the EBA register itself confers no legal rights."
                        },
                        {
                            "text": "Germany: the Zahlungsdiensteaufsichtsgesetz provides BaFin authorisation routes for payment institutions and electronic money institutions. Confirm the actual activity and exclusions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For the activities and institutions within ZAG; do not infer payment institution status from supplying an API."
                        },
                        {
                            "text": "Austria: FMA licenses payment institutions under ZaDiG 2018 and registers account information service providers.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        },
                        {
                            "text": "Belgium: The Act of 11 March 2018 governs payment and electronic money institutions; verify the NBB authorisation category.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-PAYMENTS",
                                "J:BE-AUTH"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        },
                        {
                            "text": "France: Under the Code monetaire et financier, ACPR authorises payment institutions; account information only providers use registration.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        },
                        {
                            "text": "Luxembourg: CSSF authorisation or registration under the Law of 10 November 2009 depends on payment, electronic money or account information activity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        },
                        {
                            "text": "Netherlands: Payment service market access falls under the Wft; DNB handles authorisation and prudential supervision, with AFM conduct supervision.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        },
                        {
                            "text": "Switzerland: Distinguish a banking licence from the Article 1b Banking Act FinTech licence, which restricts investment of accepted deposits and payment of interest.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FINTECH-LICENCE"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the entity actually performing the regulated activity, after checking exclusions, existing permissions and cross border routes."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Payment initiation providers must not store sensitive payment data; account information providers must restrict data use to the requested account information service.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-PSD2-LAW"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For the respective PSD2 services as implemented nationally, not every payment platform."
                        },
                        {
                            "text": "Switzerland: under Article 9 FADP the controller remains responsible when a processor handles data, must be satisfied the processor can guarantee data security, and the processor may sub-contract only with the controller's prior consent.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For processing within Swiss FADP scope."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For payment initiation or account information services, show how credentials are protected and account access stays within the permitted service.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-PSD2-LAW"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For the Article 66 or 67 service performed by the authorised or registered provider."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 expects an inventory of outsourced functions, security requirements and audit and supervisory access for addressees.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "DORA Article 5 assigns ICT risk framework approval and oversight to the financial entity's management body.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For DORA financial entities within Article 5, after checking exclusions and the simplified framework."
                        },
                        {
                            "text": "Switzerland: the bank specifies internal outsourcing approval and signing responsibilities. FINMA Circular 2018/3 requires a responsible monitoring unit while retaining accountability with the bank.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For significant outsourced functions within the circular; check applicable proportionality and exemptions."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Austria: the ECB lists Finanzmarktaufsicht as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Belgium: the ECB lists National Bank of Belgium as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "France: the ECB lists Autorité de contrôle prudentiel et de résolution as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Germany: the ECB lists BaFin as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Luxembourg: the ECB lists Commission de Surveillance du Secteur Financier as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Netherlands: the ECB lists De Nederlandsche Bank as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Switzerland: FINMA's Article 1a Banking Act assessment concerns the bank's deposit or refinancing activity; the core system supplier does not acquire a banking licence by supplying software.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-BANK"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the relevant regulated institution and activity; establish the legal entity and permission before mapping platform controls."
                        },
                        {
                            "text": "For credit institutions in the Single Supervisory Mechanism, the ECB grants the banking licence through the relevant national authority entry point. The country supervisor listed here is not a substitute for this authorisation.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-LICENCE"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI"
                            ],
                            "applies_when": "For banks in the SSM licensing framework; verify legal entity, activity and any exemption."
                        },
                        {
                            "text": "Spain: the ECB lists Banco de España as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "ES"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Italy: the ECB lists Banca d'Italia as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "IT"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Portugal: the ECB lists Banco de Portugal as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "PT"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Greece: the ECB lists Bank of Greece as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "GR"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        },
                        {
                            "text": "Finland: the ECB lists Finanssivalvonta as the national competent banking supervisor. Confirm the bank's supervisory route before assigning approval evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-BANK-SUPERVISORS"
                            ],
                            "jurisdictions": [
                                "FI"
                            ],
                            "applies_when": "For banking supervision in the Single Supervisory Mechanism; not an investment, insurance or general software regulator mapping."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "DORA Article 30 requires ICT contracts to identify processing and storage countries and address data protection. This is not an EU only hosting mandate.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For ICT contracts of covered EU financial entities under DORA Article 30."
                        },
                        {
                            "text": "Swiss bank outsourcing contracts must define security controls. Overseas arrangements must preserve enforceable audit access and access in Switzerland to information needed for restructuring or resolution.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For outsourcing within Circular 2018/3; this does not impose Swiss only hosting."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "DORA Article 24 calls for proportionate resilience testing and documented correction of weaknesses. Show the bank's relevant test and remediation evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-DORA"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For covered EU banks, accounting for microenterprise and simplified framework provisions."
                        },
                        {
                            "text": "Show the outsourced function inventory, risk assessment, monitoring evidence and enforceable bank, auditor and FINMA inspection rights.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the bank's significant outsourced functions and relevant subcontractors."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "The EBA loan guidelines place the credit decision with the authorised decision maker under the institution's policies and governance. Identify that delegation rather than assume a universal committee.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-LOAN-GL"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For institutions and credit products within EBA/GL/2020/06; national supervisory applicability must be confirmed."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 applies to banks, insurers and selected financial institutions under FinIA. For an addressee, responsibility for outsourced functions stays with the institution, which must select, instruct and control the provider.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular; confirm the buyer's licence category."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Germany: the Bundesbank explains activity based authorisation under the Kreditwesengesetz. Determine whether the business conducts regulated banking or financial services before assigning a lending permission.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-FINTECH"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For the business's own regulated activity; technology support for a lender does not alone establish authorisation scope."
                        },
                        {
                            "text": "Austria: banking transactions within BWG require the applicable authorisation. FMA distinguishes CRR banks using the ECB route from institutions authorised nationally.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-BANK-LICENCE"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For the stated regulated lender and credit activity, with exemptions and existing permissions checked."
                        },
                        {
                            "text": "Belgium: FSMA supervises access for consumer and mortgage credit providers. Determine that credit category before selecting the permission.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-CREDIT"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For the stated regulated lender and credit activity, with exemptions and existing permissions checked."
                        },
                        {
                            "text": "France: habitual own account lending can require ACPR authorisation as a societe de financement under the Code monetaire et financier.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-CREDIT"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For the stated regulated lender and credit activity, with exemptions and existing permissions checked."
                        },
                        {
                            "text": "Luxembourg: professionals granting loans to the public on own account can fall under Article 28-4 of the Law of 5 April 1993 and CSSF supervision.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-CREDIT"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For the stated regulated lender and credit activity, with exemptions and existing permissions checked."
                        },
                        {
                            "text": "Netherlands: nonbank credit providers use the applicable AFM route. A bank with the relevant ECB or DNB licence can offer credit under the Wft without a separate AFM licence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-CREDIT",
                                "J:NL-BANK-PERMISSIONS"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For the stated regulated lender and credit activity, with exemptions and existing permissions checked."
                        },
                        {
                            "text": "Switzerland: a company that finances an open group of borrowers on its own account and refinances itself to a considerable extent through several banks is a bank under Article 1a Banking Act and needs a FINMA licence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-BANK"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the lender's own activity; a software supplier does not need a bank licence by supplying software."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Before the loan agreement, the EBA guidelines call for sufficient, accurate and current borrower data supporting creditworthiness and risk assessment.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-LOAN-GL"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For credit assessments within the guidelines; collection must also comply with applicable personal data law."
                        },
                        {
                            "text": "Switzerland: under Article 9 FADP the controller remains responsible when a processor handles data, must be satisfied the processor can guarantee data security, and the processor may sub-contract only with the controller's prior consent.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For processing within Swiss FADP scope."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "The documented assessment must justify approval or refusal. Preserve the decision conditions and evidence that prerequisites were met before agreement and disbursement.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-LOAN-GL"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For the loan origination process within EBA/GL/2020/06 paragraphs 193 to 198."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 expects an inventory of outsourced functions, security requirements and audit and supervisory access for addressees.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Under Article 22 of Regulation 2017/565, the management body appoints the compliance officer; the compliance function reports on controls and deficiencies.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-MIFID-ORG"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For MiFID investment firms. Confirm the buyer's delegated purchasing authority separately."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 applies to banks, insurers and selected financial institutions under FinIA. For an addressee, responsibility for outsourced functions stays with the institution, which must select, instruct and control the provider.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular; confirm the buyer's licence category."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Austria: WAG 2018 Article 3 requires the relevant investment service licence from FMA.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-WEALTH"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "Belgium: Separate FSMA's portfolio management and investment advice category from NBB's stockbroking authorisation category.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-WEALTH",
                                "J:BE-AUTH"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "France: AMF authorises portfolio management companies; other investment services use ACPR authorisation after AMF programme approval.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-WEALTH",
                                "J:FR-AMF-AUTH"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "Germany: Separate investment services under WpIG from financial services under KWG before choosing the permission route.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-WEALTH"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "Luxembourg: CSSF authorises investment firms under Articles 13 to 24-9 of the Law of 5 April 1993.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-WEALTH"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "Netherlands: AFM issues investment firm authorisations. Do not use the DNB payments licence as evidence of investment permissions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-FINANCIAL-AUTH"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        },
                        {
                            "text": "Switzerland: Commercial portfolio managers require FINMA authorisation under FinIA and normally ongoing supervision by a supervisory organisation.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-PORTFOLIO"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For the specified investment entity and activity; check exemptions, group supervision and cross border permissions."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Article 21 requires systems that protect information security, integrity and confidentiality. Suitability workflows also need reliable client information for the relevant assessment.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-MIFID-ORG"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For the investment firm and covered advisory or portfolio service."
                        },
                        {
                            "text": "Switzerland: under Article 9 FADP the controller remains responsible when a processor handles data, must be satisfied the processor can guarantee data security, and the processor may sub-contract only with the controller's prior consent.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For processing within Swiss FADP scope."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For an EU investment firm, check the national register for the legal entity and authorised investment activities. ESMA's consolidated register points back to national authorities.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-INVEST"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For regulated investment services; the evidence must match the actual entity and service offered."
                        },
                        {
                            "text": "For retail investment advice, Article 54 requires a suitability report explaining the recommendation against the client's circumstances, objectives and risk capacity. Automation does not transfer the firm's assessment responsibility.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-MIFID-ORG"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For advice requiring suitability assessment; distinguish execution only and other services."
                        },
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 expects an inventory of outsourced functions, security requirements and audit and supervisory access for addressees.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "Switzerland: FINMA Circular 2018/3 applies to banks, insurers and selected financial institutions under FinIA; for an addressee, responsibility for outsourced functions stays with the institution.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "France: providing payment services as a usual business requires ACPR authorisation as a payment institution; a provider offering only account information registers instead.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Germany: under section 10(1) ZAG, providing payment services in Germany on a commercial basis needs written BaFin authorisation; e-money institutions need the same under section 11(1).",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Luxembourg: a person established in Luxembourg needs written CSSF authorisation to provide payment services or issue electronic money (Law of 10 November 2009, Articles 6 and 24-2); account information providers register with the CSSF.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Netherlands: under the Wft, payment service providers need authorisation; DNB grants it and supervises them prudentially, while the AFM handles market conduct.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-PAYMENTS"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Switzerland: the FinTech licence lets an institution accept public deposits of up to CHF 100 million if they are not invested and no interest is paid; check whether the expense product's money flows fall under it.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FINTECH-LICENCE"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Austria: under section 7(1) of the Payment Services Act 2018 (ZaDiG 2018), providing payment services in Austria on a commercial basis needs an FMA concession as a payment institution; the FMA consults the Oesterreichische Nationalbank before granting it.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-ZADIG-BILL"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        },
                        {
                            "text": "Belgium: the National Bank of Belgium is the national competent authority for payment services and electronic money; its guide sets out authorisation as a payment or electronic money institution and registration for limited institutions and account information providers.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-NBB-PI-GUIDE"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "Only if the expense product itself executes payments or issues electronic money; expense record keeping alone does not need a payment licence."
                        }
                    ],
                    "procurement_payment": [
                        {
                            "text": "France's invoicing rollout requires receipt from September 2026 when the supplier must issue electronically. Large and intermediate enterprises issue from that date; smaller and micro enterprises follow in September 2027.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-EINVOICE-TIMING"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For businesses and transactions within the French electronic invoicing reform; distinguish invoice intake from payment execution."
                        }
                    ],
                    "data_privacy": [
                        {
                            "text": "Switzerland: under Article 9 FADP the controller remains responsible when a processor handles employee expense data and must be satisfied the processor can guarantee data security.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-FADP"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For processing within Swiss FADP scope."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For a provider that executes payments, check its entry in the national register; the EBA register is built from national data and confers no rights in law.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-PSD2"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For payment and electronic money institutions under PSD2 as implemented nationally."
                        },
                        {
                            "text": "Switzerland: for a FINMA Circular 2018/3 addressee, keep an inventory of outsourced functions with security, audit and supervisory access terms.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Only for addressees of the circular."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "The manufacturer's responsible body endorses and remains accountable for the written product approval process, including when product design is outsourced.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-INS-PRODUCT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For manufacturers within Regulation 2017/2358; distributor roles are distinct."
                        },
                        {
                            "text": "Swiss insurers define their internal outsourcing signers. Outsourcing significant functions affects the business plan and requires the applicable FINMA authorisation.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For insurer outsourcing within Circular 2018/3, with captive exceptions checked."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "Germany: an insurtech carrying on insurance business needs the applicable authorisation under the Versicherungsaufsichtsgesetz. BaFin's guidance ties this to the insurance activity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:DE-INSURANCE"
                            ],
                            "jurisdictions": [
                                "DE"
                            ],
                            "applies_when": "For conducting insurance business, not merely supplying insurance software."
                        },
                        {
                            "text": "France: ACPR's authorisation routes distinguish insurance undertakings from banking institutions. Confirm the prospect's insurance entity and approved activity.",
                            "kind": "legal",
                            "source_ids": [
                                "J:FR-AUTH"
                            ],
                            "jurisdictions": [
                                "FR"
                            ],
                            "applies_when": "For institutions within ACPR's insurance authorisation remit; do not treat a software supplier as an insurer."
                        },
                        {
                            "text": "Austria: Insurer licensing is governed by Versicherungsaufsichtsgesetz 2016 through FMA, with the appropriate domestic or cross border route.",
                            "kind": "legal",
                            "source_ids": [
                                "J:AT-INSURANCE"
                            ],
                            "jurisdictions": [
                                "AT"
                            ],
                            "applies_when": "For carrying on insurance business; an intermediary or technology supplier is a different activity."
                        },
                        {
                            "text": "Belgium: NBB's insurance and reinsurance authorisation category is separate from payment and stockbroking permissions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:BE-AUTH"
                            ],
                            "jurisdictions": [
                                "BE"
                            ],
                            "applies_when": "For carrying on insurance business; an intermediary or technology supplier is a different activity."
                        },
                        {
                            "text": "Netherlands: DNB authorisation or a valid exemption is required for insurer activity under the Wft.",
                            "kind": "legal",
                            "source_ids": [
                                "J:NL-INSURANCE"
                            ],
                            "jurisdictions": [
                                "NL"
                            ],
                            "applies_when": "For carrying on insurance business; an intermediary or technology supplier is a different activity."
                        },
                        {
                            "text": "Switzerland: FINMA licenses insurers under the Insurance Supervision Act and approves relevant business plan changes.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-INSURANCE"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For carrying on insurance business; an intermediary or technology supplier is a different activity."
                        },
                        {
                            "text": "Luxembourg: Article 44 of the amended insurance sector law requires prior authorisation through CAA. Article 45 ties the permission to the approved insurance classes.",
                            "kind": "legal",
                            "source_ids": [
                                "J:LU-INS-LAW"
                            ],
                            "jurisdictions": [
                                "LU"
                            ],
                            "applies_when": "For establishing an insurer or extending its insurance classes, subject to statutory exceptions."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "Insurance processing involving health data needs an applicable GDPR Article 9 condition as well as an Article 6 basis. Check additional national health data conditions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-GDPR-LAW"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "Where underwriting, claims or related processing uses personal health data; ordinary contract necessity alone is insufficient."
                        },
                        {
                            "text": "Swiss insurer outsourcing must preserve contractual security requirements and supervisory access to information, including when the provider is overseas.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For outsourced functions within the circular; separate personal data requirements still apply."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For an EU insurance undertaking, verify authorisation with the relevant national authority. EIOPA states that national registers prevail over conflicting entries in its consolidated register.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-INSURANCE"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For insurance undertakings; do not use the same register as proof of an intermediary's permission."
                        },
                        {
                            "text": "Retain product approval actions for audit, with testing against the target market and corrective action. The target assessment includes relevant sustainability objectives.",
                            "kind": "legal",
                            "source_ids": [
                                "J:EU-INS-PRODUCT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For product manufacture and significant changes within Articles 4 6 and 9."
                        },
                        {
                            "text": "Maintain the insurer outsourcing inventory with business plan form J and the related control and audit evidence.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-OUTSOURCING"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For insurer functions within Circular 2018/3."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "Swiss operator registration depends on using the specified licensed spectrum or nationally managed addressing resources. Establish the operator's actual resource use before treating registration as a prerequisite.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-TELECOM"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "For Swiss telecommunications service providers within the Telecommunications Act registration trigger."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For a Swiss service that supplies public telephony, verify emergency call routing and caller location transfer against the applicable OFCOM technical rules. Establish whether the offering is public telephone service before applying this obligation.",
                            "kind": "legal",
                            "source_ids": [
                                "J:CH-EMERGENCY"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "Publicly available telephone service; use the edition and routing table valid at implementation."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "ENISA suggests demonstrating protected cloud backups and tested recovery across availability zones where the architecture uses them.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects procedures for supply chain risks and information security requirements in contracts with external providers, including cloud service providers.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Document access policy and risk appropriate authentication for remote, sensitive and privileged access.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-NIS2-IMPLEMENT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects a clearly defined procedure for granting and managing permissions and access data for users, devices and processes.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Demonstrate controls against malicious email content and unauthorised software, with user reporting and safe email practices.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-NIS2-IMPLEMENT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard's awareness programme addresses phishing through fake websites, emails and text messages, and it expects data in transit to be protected.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "ENISA evidence examples include role specific training objectives, effectiveness assessments and training after relevant role changes.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects all staff to be informed and trained on cybersecurity, with higher level users particularly aware of their role and responsibility.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show development security rules covering specification through testing, including outsourced development and protected development environments.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard treats secure software development as an integral part of the development process in office IT, and expects security requirements in contracts with software vendors.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "For mobile application deployments, document permitted device use, secure configuration and separation of development from operational systems.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects mobile devices and their data to be protected through security settings, limited access, security software and central management.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Show log review, alarm response, retention decisions and controls against unauthorised log access or alteration.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects continuous network monitoring to detect cybersecurity events and monitoring of staff ICT use.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Limit network connections to operational need; show endpoint execution controls and protection against malicious software.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-NIS2-IMPLEMENT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects a baseline configuration for ICT infrastructure that follows security principles such as least functionality, and monitoring of configuration changes.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Record test scope, method, findings and remediation. Choose penetration testing when the risk assessment supports that technique.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-ENISA-TECH"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first. ENISA examples are guidance."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects vulnerability scans and a procedure for dealing with identified vulnerabilities. Feed penetration test findings into that procedure.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Security testing may include vulnerability scanning and dynamic application tests. Select methods by risk and feed findings into control review.",
                            "kind": "operating",
                            "source_ids": [
                                "J:EU-NIS2-IMPLEMENT"
                            ],
                            "jurisdictions": [
                                "AT",
                                "BE",
                                "FR",
                                "DE",
                                "LU",
                                "NL",
                                "ES",
                                "IT",
                                "PT",
                                "GR",
                                "FI",
                                "SE"
                            ],
                            "applies_when": "For relevant digital entities within Implementing Regulation 2024/2690 in the named EU countries; establish national entity scope first."
                        },
                        {
                            "text": "Switzerland: the ICT minimum standard expects continuous monitoring to detect unauthorised persons, devices and software, and vulnerability scans.",
                            "kind": "operating",
                            "source_ids": [
                                "J:CH-ICT-MIN",
                                "J:CH-ICT-MIN-STATUS"
                            ],
                            "jurisdictions": [
                                "CH"
                            ],
                            "applies_when": "The ICT minimum standard is mandatory for electricity providers since 1 July 2024 and gas providers since 1 July 2025, and recommended for other critical infrastructure operators."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    },
    {
        "schema_version": "1.0.0",
        "region_id": "north-america",
        "region_name": "United States",
        "review_status": "draft",
        "updated_at": "2026-12-04",
        "scope_note": "This draft covers the United States only. Owner scope, 4 December 2026: Canada and Mexico are outside the six regions. It is not one legal market. State, buyer type and activity must be established where relevant. No US state rule is presented as national. Draft for owner review. Final owner scope permits remaining subtypes to inherit. Specific means a sourced addition for the named activity, not complete country coverage. Pending topics retain narrower research gaps.",
        "reader_hints": {
            "aliases": [
                "North America",
                "United States"
            ],
            "countries": [
                {
                    "code": "US",
                    "name": "United States",
                    "aliases": [
                        "United States",
                        "United States of America",
                        "USA",
                        "U.S."
                    ],
                    "cities": [
                        "New York",
                        "San Francisco",
                        "Boston",
                        "Chicago",
                        "Austin"
                    ],
                    "currencies": [
                        "USD",
                        "US dollar"
                    ],
                    "regulators": [
                        "Federal Deposit Insurance Corporation",
                        "Office of the Comptroller of the Currency",
                        "Federal Communications Commission",
                        "Securities and Exchange Commission",
                        "FinCEN"
                    ]
                }
            ]
        },
        "defaults": {
            "decision_approvers": [
                {
                    "text": "Which state and legal entity will buy, and who signs off budget, operational risk and personal data handling?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sector_regulator": [],
            "procurement_payment": [
                {
                    "text": "What procurement route, invoice currency, tax treatment, acceptance terms and payment schedule has this buyer confirmed?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "data_privacy": [
                {
                    "text": "United States: the FTC's business guidance recommends documenting the personal data held, restricting access, retaining only what is needed and disposing of it safely. Use that evidence to substantiate security claims.",
                    "kind": "operating",
                    "source_ids": [
                        "J:US-FTC-SECURITY"
                    ],
                    "jurisdictions": [
                        "US"
                    ],
                    "applies_when": "Business security guidance, not a certification or a substitute for state, sector and contractual requirements."
                }
            ],
            "buyer_language": [
                {
                    "text": "Which language does the buying team require for the contract, implementation, evidence and support?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "proof": [
                {
                    "text": "Which local workflow and buyer approved acceptance test will show that the proposed outcome is achievable?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "objections": [
                {
                    "text": "Which unresolved approval requirement is most likely to block the purchase, and who can validate the evidence?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ],
            "sales_motion": [
                {
                    "text": "Who owns the pilot, its success criteria and the decision to fund the next stage in each market?",
                    "kind": "question",
                    "source_ids": [],
                    "jurisdictions": [],
                    "applies_when": ""
                }
            ]
        },
        "verticals": [
            {
                "vertical_id": "logistics-tech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: for operations covered by 49 CFR Part 395, demonstrate the driver's duty record and electronic logging workflow, including the applicable exceptions.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-ELD"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For covered US motor carrier operations. Software supply alone does not make the supplier a motor carrier."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [
                        {
                            "text": "United States: align a bank buyer's evidence review with the OCC, Federal Reserve and FDIC Interagency Guidance on Third Party Relationships. Prepare for due diligence, contract review, monitoring and exit planning.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-BANK-THIRDPARTY"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For banking organisations supervised by the issuing agencies; expectations depend on the arrangement's risk and complexity."
                        }
                    ],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "vertical-saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "United States: OSHA requires many employers with more than 10 employees to record work-related injuries and illnesses on Forms 300, 300A and 301 or equivalents, and establishments meeting size and industry criteria submit the data electronically once a year (2 January to 2 March). Field and construction software that logs incidents should map to these forms.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:US-OSHA-REC"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Buyer runs construction or field service crews in the US."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "California: the CCPA regulations (section 7051, March 2023 text) require the business's contract with a service provider to prohibit selling or sharing the personal information, name the specific business purposes, bar use outside the direct business relationship and require the same level of privacy protection. Expect California buyers to ask for these terms in the vendor contract; newer regulations effective 1 January 2026 were not read.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:US-CA-CPPA-7051"
                            ],
                            "jurisdictions": [
                                "US-CA"
                            ],
                            "applies_when": "Buyer is a business covered by the CCPA."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: under the FLSA recordkeeping rules (29 CFR Part 516, DOL Fact Sheet #21), covered employers keep hours worked each day and week, pay rate, earnings and deductions for each non-exempt worker, payroll records for at least three years and time cards for two. Vertical software that captures field or shift time becomes part of the buyer's wage and hour record, so retention and export are part of the proof.",
                            "kind": "legal",
                            "source_ids": [
                                "HX:US-DOL-FLSA-REC"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Buyer has non-exempt hourly workers whose time the software records."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ai-native",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: if the buyer uses the NIST AI Risk Management Framework, organise evidence around the risks of the actual use case. NIST describes the framework as voluntary.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-AI-RMF"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Use only as an agreed assurance framework; do not represent it as a general legal approval or claim it is uniquely applicable to the US."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "ites",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: FTC guidance recommends capable service providers, written security requirements and verification during outsourced information handling.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-FTC-SUPPLIERS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Business guidance; sector and state obligations need separate scope checks."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [
                        {
                            "text": "United States: a covered interconnected voice service must be assessed against the FCC E911 requirements in 47 CFR 9.11. Establish the service classification and geographic scope first.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-E911"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only for interconnected VoIP services and calls within the rule's scope; do not extend this to all communications software."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: ask whether the buyer's contract requires the NIST Cybersecurity Framework. NIST says most organisations use it voluntarily; the framework is not itself a regulatory certification.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-CSF"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "A government or contractual requirement needs its own scope check; do not infer a universal mandate."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "software",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SSDF 1.1 supports producer and buyer assurance for secure development, software protection and vulnerability response.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-SSDF"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Recommended framework unless the applicable contract or rule requires it; draft 1.2 is not final."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "vertical_id": "saas",
                "status": "specific",
                "inherits_from": "defaults",
                "inheritance_note": "Country scoped vertical context supplements the defaults. Apply only notes for the named country and activity.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: FTC guidance recommends testing privacy and security features, written provider security expectations and ongoing oversight.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-FTC-SUPPLIERS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Business security guidance for the hosted service, not universal certification."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ],
        "subtypes": [
            {
                "subtype_id": "freight-visibility",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "freight-marketplace",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "seller-shipping",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "last-mile",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "warehousing",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "transport-management",
                "vertical_id": "logistics-tech",
                "status": "inherited",
                "inherits_from": "logistics-tech",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "payments-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires the institution to designate a Qualified Individual to run its information security program, who must report in writing to the board or governing body at least annually.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: determine whether the actual funds activity makes the entity a money services business under 31 CFR Chapter X. FinCEN registration has exceptions, including a person acting solely as another MSB's agent.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FINCEN"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For federal MSB registration scope; this does not settle state licensing, bank charter or other obligations."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires selecting service providers that can protect customer information, setting security expectations in the contract and monitoring them, with multi factor authentication for anyone accessing customer information.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires a written risk assessment, annual penetration testing unless continuous monitoring is in place, and vulnerability scans every six months.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "core-banking",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: under the interagency guidance, the bank's board has ultimate responsibility for overseeing third party risk management, approves appropriate policies and may approve or delegate approval of contracts involving higher risk activities.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-INTERAGENCY-TPRM"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For banking organisations supervised by the Federal Reserve, FDIC or OCC."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: the 2023 interagency guidance from the Federal Reserve, FDIC and OCC sets a third party risk management life cycle for banking organisations: planning, due diligence, contract negotiation, ongoing monitoring and termination.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-BANK-THIRDPARTY"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For banking organisations supervised by those agencies; the guidance adds no new requirements."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: using a third party does not reduce a bank's duty to comply with laws, including those on the security of customer information.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-BANK-THIRDPARTY"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For supervised banking organisations."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: a bank's use of a third party does not remove its responsibility for safe operations and applicable law. Provide control and monitoring evidence for the bank's chosen supervisory review.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-BANK-THIRDPARTY"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For a supervised bank relationship; a core banking platform supplier does not inherit the bank's charter."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "lending",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires the institution to designate a Qualified Individual to run its information security program, who must report in writing to the board or governing body at least annually.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: a non bank lender is a financial institution under the FTC Safeguards Rule and must run a written information security program; state licensing applies separately.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires selecting service providers that can protect customer information, setting security expectations in the contract and monitoring them, with multi factor authentication for anyone accessing customer information.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For financial institutions under FTC jurisdiction, such as non bank money services businesses and lenders; banks follow banking agency rules."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: under ECOA Regulation B, 12 CFR 1002.9, required adverse action reasons must identify the principal factors actually used. Demonstrate the explanation workflow for the creditor's applicable notice route.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-REG-B"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For covered credit decisions and notices; check business credit, incomplete application and other exceptions rather than applying one notice process to every loan."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "wealth-investment",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: a registered investment adviser must designate a chief compliance officer responsible for administering its compliance policies and procedures (rule 206(4)-7).",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-SEC-2067"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For SEC registered investment advisers; state registered advisers follow state rules."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: an investment adviser may be registered with the SEC or one or more state securities authorities. Verify the entity's actual registration and applicable exceptions before assigning an approval route.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-ADVISERS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Investment adviser registration only; not the registration regime for every broker, fund or software supplier."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: amended Regulation S-P requires covered institutions, including registered investment advisers, to keep a written incident response program and to notify affected individuals within 30 days of becoming aware of unauthorised access to sensitive customer information.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-REGSP"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For covered institutions; larger entities had 18 months and smaller entities 24 months from Federal Register publication to comply."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: the adviser must adopt written compliance policies and procedures and review them at least annually (rule 206(4)-7). Show how the workflow supports that review.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-SEC-2067"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For SEC registered investment advisers."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "spend-expense",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires the institution to designate a Qualified Individual to run its information security program, who must report in writing to the board or governing body at least annually.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only where the expense provider is itself a financial institution under the FTC Safeguards Rule."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: if the expense product transmits money, check whether the provider is a money services business that must register with FinCEN within 180 days of establishment and renew every two years.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FINCEN"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only where the provider's own activity makes it a money services business; agents of another MSB are exempt from registering."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires selecting service providers that can protect customer information, setting security expectations in the contract and monitoring them, with multi factor authentication for anyone accessing customer information.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only where the expense provider is itself a financial institution under the FTC Safeguards Rule."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: the FTC Safeguards Rule requires a written risk assessment, annual penetration testing unless continuous monitoring is in place, and vulnerability scans every six months.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-FTC-SAFEGUARDS"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only where the expense provider is itself a financial institution under the FTC Safeguards Rule."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "insurance",
                "vertical_id": "fintech",
                "status": "specific",
                "inherits_from": "fintech",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [
                        {
                            "text": "United States: the NAIC Insurance Data Security Model Law requires the insurer's board, or a board committee, to require executive management to develop and maintain the information security program and to receive reports on it.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-NAIC-668"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only in states that adopted the NAIC Insurance Data Security Model Law; check the state's own version."
                        }
                    ],
                    "sector_regulator": [
                        {
                            "text": "United States: insurance regulation is primarily state based. NAIC supports state regulators but does not issue licences, and a model law is not automatically law in any state.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-INSURANCE"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Identify the relevant state and adopted instrument before attaching a specific insurance or cyber obligation."
                        }
                    ],
                    "procurement_payment": [],
                    "data_privacy": [
                        {
                            "text": "United States: the model law requires the licensee to use due diligence in selecting third party service providers and to require them to protect the information they can access.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-NAIC-668"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only in states that adopted the NAIC Insurance Data Security Model Law; check the state's own version."
                        }
                    ],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: under the model law, each domestic insurer certifies its compliance to the state commissioner by 15 February each year and keeps the supporting records for five years.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-NAIC-668"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Only in states that adopted the NAIC Insurance Data Security Model Law; check the state's own version."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "customer-service",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "crm-marketing",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "collaboration",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-growth",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "construction",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "property-management",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "field-services",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "fmcg-retail-execution",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "industry-hr-payroll",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "hotel-lodging",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "retail-restaurant-ops",
                "vertical_id": "vertical-saas",
                "status": "inherited",
                "inherits_from": "vertical-saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "agents-copilots",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "voice-language-models",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "enterprise-search",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "it-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "bpo-cx",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-engineering",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-services",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "operators-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the telecom vertical notes for the United States. No narrower sourced addition yet.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cpaas-messaging",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "telecom-software",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "business-voice-ucaas",
                "vertical_id": "telecom",
                "status": "specific",
                "inherits_from": "telecom",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: for a covered interconnected VoIP service, test emergency routing, location handling and the required subscriber notice of service limitations under 47 CFR 9.11.",
                            "kind": "legal",
                            "source_ids": [
                                "J:US-E911"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Match fixed or nonfixed service requirements and the rule's geographic conditions."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "developer-platform",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "data-infrastructure",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "observability",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "testing",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "dev-tools",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "cloud-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: federal agency buyers rely on FedRAMP; the FedRAMP Marketplace is a searchable database of FedRAMP certified cloud services. Check the service's status there.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-FEDRAMP"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "For US federal agency buyers; a commercial buyer may ask for it only as evidence."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "identity-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-63B-4 (July 2025) sets authentication and authenticator management requirements at three assurance levels for government systems.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-63B"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "email-security",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-177 Rev. 1, Trustworthy Email, recommends SPF, DKIM and DMARC for sender authentication and TLS for transport security.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-177"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "awareness-training",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-50 Rev. 1 (September 2024) describes a life cycle approach to a cybersecurity and privacy learning program, with metrics to evaluate it.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-50"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Map secure development evidence to the SSDF lifecycle, including protected development work, security testing and vulnerability response. Confirm which practices the buyer's contract actually requires.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-SSDF"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST SSDF 1.1 guidance; not an automatic obligation for every US software supplier."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "mobile-appsec",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-163 Rev. 1 describes a mobile application vetting process to confirm that apps meet security requirements and are reasonably free of vulnerabilities.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-163"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "soc-services",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-61 Rev. 3 (April 2025) gives incident response recommendations as a CSF 2.0 community profile, covering preparation, detection, response and recovery.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-61"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "endpoint-network",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "United States: NIST SP 800-40 Rev. 4 (April 2022) describes enterprise patch management as identifying, prioritising, acquiring, installing and verifying updates.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-NIST-40"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST guidance; voluntary unless the buyer's contract, federal status or sector rule requires it."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "document-ai",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "ai-video",
                "vertical_id": "ai-native",
                "status": "inherited",
                "inherits_from": "ai-native",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "engineering-talent",
                "vertical_id": "ites",
                "status": "inherited",
                "inherits_from": "ites",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "product-management",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "digital-adoption",
                "vertical_id": "saas",
                "status": "inherited",
                "inherits_from": "saas",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "pentest",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Agree assessment scope and authorised methods, document findings and plan mitigation. NIST SP 800-115 describes the benefits and limitations of testing techniques rather than certifying a product.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-SECURITY-TEST"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "Technical testing guidance; establish contractual and system owner authorisation separately."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "attack-surface-dast",
                "vertical_id": "cybersecurity",
                "status": "specific",
                "inherits_from": "cybersecurity",
                "inheritance_note": "Country and activity scoped additions supplement the vertical. Other countries use applicable vertical notes. Specific status does not assert complete country depth.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [
                        {
                            "text": "Use vulnerability scanning within a planned assessment. Review findings and technique limitations before treating a scan as evidence of effective security.",
                            "kind": "operating",
                            "source_ids": [
                                "J:US-SECURITY-TEST"
                            ],
                            "jurisdictions": [
                                "US"
                            ],
                            "applies_when": "NIST testing guidance; scan coverage alone is not a comprehensive assurance programme."
                        }
                    ],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "process-orchestration",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "open-source-support",
                "vertical_id": "software",
                "status": "inherited",
                "inherits_from": "software",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            },
            {
                "subtype_id": "iot-connectivity",
                "vertical_id": "telecom",
                "status": "inherited",
                "inherits_from": "telecom",
                "inheritance_note": "Uses the applicable vertical notes. No separate subtype research completed in this owner approved bounded pass; no equivalence claim is made.",
                "context": {
                    "decision_approvers": [],
                    "sector_regulator": [],
                    "procurement_payment": [],
                    "data_privacy": [],
                    "buyer_language": [],
                    "proof": [],
                    "objections": [],
                    "sales_motion": []
                },
                "pending_topics": []
            }
        ]
    }
];
exports.REGION_SOURCES = {
    "HX:EG-ETA-EINV": {
        "source_id": "HX:EG-ETA-EINV",
        "region_id": "middle-east",
        "jurisdiction": "EG",
        "title": "Egyptian Tax Authority home page (e-invoice and e-receipt)",
        "publisher": "Egyptian Tax Authority (ETA)",
        "url": "https://eta.gov.eg/en/home",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "All taxpayers must issue electronic tax invoices for services and goods from 15 December 2022; from 1 April 2023 only entities that issue and deal with e-invoices may import, export or deal with the customs system.",
        "limitations": "Publication date: not shown on the page. E-receipt dates and later phases were not read."
    },
    "HX:EG-MCIT-PDPL": {
        "source_id": "HX:EG-MCIT-PDPL",
        "region_id": "middle-east",
        "jurisdiction": "EG",
        "title": "Press release on the Personal Data Protection Law No. 151 of 2020",
        "publisher": "Ministry of Communications and Information Technology (MCIT), Egypt",
        "url": "https://mcit.gov.eg/en/Media_Center/Press_Room/Press_Releases/63220",
        "publication_date": "2021-03-12",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "The law obliges data collectors and processors to obtain licences, permits and approvals; requests go to the Personal Data Protection Center.",
        "limitations": "Predates the executive regulations. The Personal Data Protection Center site (pdpc.gov.eg) timed out on 2026-12-04, so the current licence categories, fees and transfer rules were not read."
    },
    "HX:KE-CBK-NPS": {
        "source_id": "HX:KE-CBK-NPS",
        "region_id": "middle-east",
        "jurisdiction": "KE",
        "title": "National Payments System",
        "publisher": "Central Bank of Kenya (CBK)",
        "url": "https://www.centralbank.go.ke/national-payments-system/",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "The National Payment System Act 2011 provides for regulation and supervision of payment systems and payment service providers; mobile money transfer operators are authorised as payment service providers; National Payment System Regulations 2014; CBK publishes a directory of authorised PSPs.",
        "limitations": "Publication date: not shown on the page. Licence category rules were not read in detail."
    },
    "HX:KE-KRA-ETIMS": {
        "source_id": "HX:KE-KRA-ETIMS",
        "region_id": "middle-east",
        "jurisdiction": "KE",
        "title": "Learn about eTIMS (FAQ)",
        "publisher": "Kenya Revenue Authority (KRA)",
        "url": "https://www.kra.go.ke/helping-tax-payers/faqs/learn-about-etims",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "All persons engaged in business must on-board eTIMS and issue electronic tax invoices, including those not registered for VAT; business expense deductions and input VAT need valid eTIMS invoices; for suppliers with turnover up to KES 5 million the buyer may issue the invoice on the supplier's behalf.",
        "limitations": "Publication date: not shown on the page. The page gives no effective dates."
    },
    "HX:KE-ODPC-REG": {
        "source_id": "HX:KE-ODPC-REG",
        "region_id": "middle-east",
        "jurisdiction": "KE",
        "title": "Guidance Note on Registration of Data Controllers and Data Processors",
        "publisher": "Office of the Data Protection Commissioner (ODPC), Kenya",
        "url": "https://www.odpc.go.ke/wp-content/uploads/2024/02/ODPC-Guidance-Note-on-Registration-of-Data-Controllers-and-Data-Processors.pdf",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Section 3: mandatory registration for private sector entities in or outside Kenya that process personal data of persons in Kenya with annual turnover or revenue of KES 5 million and above or more than 10 employees; listed sectors (including financial services, telecommunications, education, hospitality, property management, direct marketing and transport) must register regardless of size; certificates valid for two years.",
        "limitations": "Publication date: not stated in the text read (PDF created 2023-11-30, uploaded 2024-02). The Data Protection Act 2019 and the 2021 Registration Regulations themselves were not opened (kenyalaw.org returned HTTP 403 on 2026-12-04)."
    },
    "HX:MA-BAM-AGREMENT": {
        "source_id": "HX:MA-BAM-AGREMENT",
        "region_id": "middle-east",
        "jurisdiction": "MA",
        "title": "Conditions d'exercice (Agrement)",
        "publisher": "Bank Al-Maghrib",
        "url": "https://www.bkam.ma/Trouvez-l-information-concernant/Reglementation/Activite-des-etablissements-de-credit-et-assimiles/Conditions-d-exercice-agrement",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Lists the wali circulars on licensing under Law 103-12, including Circular 7/W/2016 (10 June 2016) on payment services, amended by 2/W/2022 and 2/W/2024 (20 December 2024), and Circular 5/W/2015 on the documents needed for an approval application.",
        "limitations": "Publication date: not shown on the page. Only circular titles were read; the circular texts were not opened."
    },
    "HX:MA-CNDP-TRANSFER": {
        "source_id": "HX:MA-CNDP-TRANSFER",
        "region_id": "middle-east",
        "jurisdiction": "MA",
        "title": "Notifier une demande de transfert a l'etranger",
        "publisher": "Commission Nationale de controle de la protection des Donnees a caractere Personnel (CNDP), Morocco",
        "url": "https://www.cndp.ma/notifier-une-demande-de-transfert-a-letranger/",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Transfers abroad only to countries on the CNDP list or in listed cases (express consent, necessity, an international agreement, or express CNDP authorisation); a transfer authorisation is granted only after the underlying processing was declared or authorised; form F118; CNDP opinion within two months, extendable once.",
        "limitations": "Publication date: not shown on the page. Law 09-08 itself was not read; the page does not cite article numbers."
    },
    "HX:NG-NCC-LICENCE": {
        "source_id": "HX:NG-NCC-LICENCE",
        "region_id": "middle-east",
        "jurisdiction": "NG",
        "title": "What are the requirements for obtaining a licence",
        "publisher": "Nigerian Communications Commission (NCC)",
        "url": "https://ncc.gov.ng/frequently-asked-questions/what-are-requirements-obtaining-licence",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Two licence categories, Class and Individual, applied for through the NCC e-services Licensing Application Management System; value added content services on short codes need an agreement with a licensed VAS aggregator, or CBN approval for mobile money services.",
        "limitations": "Publication date: not shown on the page. Does not say which services need a licence under the Nigerian Communications Act 2003."
    },
    "HX:NG-NDPC-REG": {
        "source_id": "HX:NG-NDPC-REG",
        "region_id": "middle-east",
        "jurisdiction": "NG",
        "title": "Guidance Notice on the Registration of Data Controllers and Data Processors of Major Importance",
        "publisher": "Nigeria Data Protection Commission (NDPC)",
        "url": "https://ndpc.gov.ng/wp-content/uploads/2025/07/Updated-Guidance-Notice-on-Registtration-2024.pdf",
        "publication_date": "2024-12-19",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Paragraph 1: designation as of major importance (more than 200 data subjects in six months, commercial ICT services on devices holding another person's data, or listed sectors including communication, education, financial, insurance, e-commerce and export and import); paragraph 5: section 29(1)(a) NDPA, a controller must ensure engaged processors meet the controller's obligations; paragraph 6: exempt categories. Notice dated 19 December 2024.",
        "limitations": "Read as text extracted from the PDF. The NDP Act GAID 2025 and the fee schedule in paragraph 7 onward were not used."
    },
    "HX:US-CA-CPPA-7051": {
        "source_id": "HX:US-CA-CPPA-7051",
        "region_id": "north-america",
        "jurisdiction": "US-CA",
        "title": "California Consumer Privacy Act Regulations, Final Regulations Text, section 7051",
        "publisher": "California Privacy Protection Agency (CPPA)",
        "url": "https://cppa.ca.gov/regulations/pdf/20230329_final_regs_text.pdf",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Section 7051(a): the contract with a service provider or contractor must prohibit selling or sharing the personal information, name the specific business purposes (not generic terms), prohibit retention, use or disclosure for other purposes or outside the direct business relationship, and require compliance with the CCPA and the same level of privacy protection.",
        "limitations": "Publication date: 2023-03-29 (package date in file name). The CPPA lists newer regulations effective 1 January 2026; that version was not read. California law only, not federal."
    },
    "HX:US-DOL-FLSA-REC": {
        "source_id": "HX:US-DOL-FLSA-REC",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Fact Sheet #21: Recordkeeping Requirements under the Fair Labor Standards Act (FLSA)",
        "publisher": "US Department of Labor, Wage and Hour Division",
        "url": "https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "29 CFR Part 516: covered employers keep records for each non-exempt worker, including hours worked each day and week, pay basis and rate, earnings and deductions; payroll records kept at least three years, wage computation records such as time cards two years.",
        "limitations": "Publication date: 2008-07 (revised). Fact sheet summary, not the regulation text."
    },
    "HX:US-OSHA-REC": {
        "source_id": "HX:US-OSHA-REC",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Injury and Illness Recordkeeping and Reporting Requirements",
        "publisher": "US Occupational Safety and Health Administration (OSHA)",
        "url": "https://www.osha.gov/recordkeeping",
        "publication_date": "",
        "accessed_date": "2026-12-04",
        "primary_source": "true",
        "claim_scope": "Many employers with more than 10 employees must record work-related injuries and illnesses on OSHA Forms 300, 300A and 301 or equivalents; certain industries are partially exempt; establishments meeting size and industry criteria submit data electronically once a year (2 January to 2 March) through the Injury Tracking Application.",
        "limitations": "Publication date: not shown on the page. The partially exempt industry list and 29 CFR 1904 text were not read."
    },
    "I:AE-AECERT": {
        "source_id": "I:AE-AECERT",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "aeCERT",
        "publisher": "Telecommunications and Digital Government Regulatory Authority",
        "url": "https://tdra.gov.ae/en/aecert",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Threat and incident analysis, vulnerability assessments, awareness",
        "limitations": "Publication date not shown. UAE Cyber Security Council site closed the connection on 2026-11-05."
    },
    "I:AE-BANK-APPROVAL": {
        "source_id": "I:AE-BANK-APPROVAL",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Outsourcing Standards for Banks section 8",
        "publisher": "Central Bank of the UAE",
        "url": "https://rulebook.centralbank.ae/en/rulebook/8-non-objection-central-bank",
        "publication_date": "2021-07-15",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Material outsourcing non-objection internal audit compliance and board evidence",
        "limitations": "Effective date and in-force status on primary rulebook. Material bank outsourcing only."
    },
    "I:AE-BANK-OUTSOURCE": {
        "source_id": "I:AE-BANK-OUTSOURCE",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Outsourcing Regulation for Banks",
        "publisher": "Central Bank of the UAE",
        "url": "https://rulebook.centralbank.ae/en/rulebook/outsourcing-regulation-banks",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank outsourcing confidentiality data ownership access and overseas sharing conditions",
        "limitations": "Primary indexed text read; live page returned 403. Bank scope only, not financial free zone rules or every software purchase."
    },
    "I:AE-CBUAE": {
        "source_id": "I:AE-CBUAE",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Federal Decree Law 6 of 2025 regarding the Central Bank, Regulation of Financial Institutions and Activities, and Insurance Business",
        "publisher": "United Arab Emirates Ministry of Finance",
        "url": "https://mof.gov.ae/wp-content/uploads/2025/11/Federal-Decree-Law-No.-6-of-2025-Regarding-the-Central-Bank-Regulation-of-Financial-Institutions-and-Activities-and-Insurance-Business.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 61 licensed financial activities includes credit, payments and insurance.",
        "limitations": "No reliable full publication date on the retrieved page. Exact release date not established from the PDF excerpt. Financial free zone scope and activity exclusions require checking. No licence conclusion for vendors."
    },
    "I:AE-CMA": {
        "source_id": "I:AE-CMA",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Federal Decree Law 32 of 2025 regarding Capital Market Authority",
        "publisher": "UAE Capital Market Authority",
        "url": "https://legislation.uaecma.gov.ae/en/capital-market-authority-law",
        "publication_date": "2025-10-14",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "New capital market authority instrument effective 1 January 2026.",
        "limitations": "Date is official gazette date. Primary indexed entry read; live open timed out. Do not conflate this authority with the Saudi authority of the same English name."
    },
    "I:AE-CMA-LAW": {
        "source_id": "I:AE-CMA-LAW",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "New CMA law",
        "publisher": "UAE Capital Market Authority",
        "url": "https://www.uaecma.gov.ae/en/new-cma-law",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Federal Decree Laws 32 and 33 of 2025 effective 1 January 2026; renaming the Securities and Commodities Authority as the Capital Market Authority",
        "limitations": "Publication date not shown."
    },
    "I:AE-DFSA": {
        "source_id": "I:AE-DFSA",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "About the DFSA",
        "publisher": "Dubai Financial Services Authority",
        "url": "https://www.dfsa.ae/about-dfsa/who-we-are/the-dfsa",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "DFSA remit for financial services conducted in or from DIFC.",
        "limitations": "No reliable full publication date on the retrieved page. DIFC only. Dubai city does not establish DIFC jurisdiction."
    },
    "I:AE-FSRA": {
        "source_id": "I:AE-FSRA",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Financial Services Regulatory Authority",
        "publisher": "Abu Dhabi Global Market",
        "url": "https://www.adgm.com/financial-services-regulatory-authority",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FSRA remit for financial services in ADGM.",
        "limitations": "No reliable full publication date on the retrieved page. ADGM only. Abu Dhabi city does not establish ADGM jurisdiction."
    },
    "I:AE-INS-OUTSOURCE": {
        "source_id": "I:AE-INS-OUTSOURCE",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Risk Management and Internal Controls Standards for Insurance Companies section 12",
        "publisher": "Central Bank of the UAE",
        "url": "https://rulebook.centralbank.ae/en/rulebook/12-outsourcing",
        "publication_date": "2022-12-30",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurer outsourcing approval policy confidentiality data handling and regulator access",
        "limitations": "In-force primary indexed text read, live page 403. CBUAE regulated insurance companies, not a rule for every intermediary or financial free zone firm."
    },
    "I:AE-INVOICE": {
        "source_id": "I:AE-INVOICE",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "FTA calls on persons subject to electronic invoicing to comply with deadlines",
        "publisher": "Federal Tax Authority",
        "url": "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.calls.on.persons.subject.to.einvoicing.to.comply.wit.the.prescribed.legal.deadlines.and.avoid.administrative.penalties.aspx",
        "publication_date": "2026-10-25",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Electronic invoicing phases by annual revenue: AED 50 million or more appoint an accredited service provider by 30 October 2026 and implement by 1 January 2027; below AED 50 million appoint by 31 March 2027 and implement by 1 July 2027.",
        "limitations": "Rechecked on the official FTA page on 2026-11-05. Dates and thresholds as stated in the notice; confirm the entity's scope and any later FTA notice."
    },
    "I:AE-PAY-DATA": {
        "source_id": "I:AE-PAY-DATA",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Retail Payment Services and Card Schemes Regulation Article 14",
        "publisher": "Central Bank of the UAE",
        "url": "https://rulebook.centralbank.ae/en/rulebook/article-14-obligations-towards-retail-payment-service-users",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Payment service user personal and payment data storage consent and necessity",
        "limitations": "Primary indexed text read. Applies to in-scope retail payment services, not a general UAE data localisation rule. No blanket assertion about separate token or stored value regimes."
    },
    "I:AE-PAY-TECH": {
        "source_id": "I:AE-PAY-TECH",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Retail Payment Services and Card Schemes Regulation Article 13",
        "publisher": "Central Bank of the UAE",
        "url": "https://rulebook.centralbank.ae/en/rulebook/article-13-technology-risk-and-information-security",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Board or board committee technology risk oversight and independent technology audit",
        "limitations": "Primary indexed text read. Scoped retail payment provider obligation. Does not name the buyer's contract signatory."
    },
    "I:AE-PDPL": {
        "source_id": "I:AE-PDPL",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Federal Decree Law 45 of 2021 concerning the Protection of Personal Data",
        "publisher": "United Arab Emirates Legislation",
        "url": "https://www.uaelegislation.gov.ae/en/legislations/1972/download",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 2 exclusions and Article 8 controller instructions and processing contract scope.",
        "limitations": "No reliable full publication date on the retrieved page. Current executive instruments and implementation timing must be checked. No universal federal privacy or residency claim."
    },
    "I:AE-TELECOM": {
        "source_id": "I:AE-TELECOM",
        "region_id": "middle-east",
        "jurisdiction": "AE",
        "title": "Issue licences to provide telecommunication services",
        "publisher": "Telecommunications and Digital Government Regulatory Authority",
        "url": "https://tdra.gov.ae/en/Services/issue-licences-to-provide-telecommunication-services",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "TDRA licence requirement for public telecom networks and services within the law.",
        "limitations": "No reliable full publication date on the retrieved page. Not a requirement for every software vendor supplying an operator."
    },
    "I:BH-CBB": {
        "source_id": "I:BH-CBB",
        "region_id": "middle-east",
        "jurisdiction": "BH",
        "title": "Central Bank of Bahrain and Financial Institutions Law",
        "publisher": "Central Bank of Bahrain",
        "url": "https://www.cbb.gov.bh/wp-content/uploads/2018/12/THE_CENTRAL_BANK_OF_BAHRAIN_AND_FINANCIAL_INSTITUTIONS_LAW_ENGLISH.pdf",
        "publication_date": "2006-09-06",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 39 and 40 CBB regulation and licensing of regulated financial services",
        "limitations": "Official English text provides foundational remit. The legislation index lists amendments. Use the current activity specific CBB Rulebook for detailed obligations."
    },
    "I:BH-NCSC": {
        "source_id": "I:BH-NCSC",
        "region_id": "middle-east",
        "jurisdiction": "BH",
        "title": "National Cyber Security Center",
        "publisher": "National Cyber Security Center, Kingdom of Bahrain",
        "url": "https://www.ncsc.gov.bh/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Cybersecurity as a national priority for critical national infrastructure; incident reporting channel",
        "limitations": "Publication date not shown."
    },
    "I:BH-PDP": {
        "source_id": "I:BH-PDP",
        "region_id": "middle-east",
        "jurisdiction": "BH",
        "title": "Law No. 30 of 2018 with Respect to Personal Data Protection Law",
        "publisher": "Bahrain national portal",
        "url": "https://www.bahrain.bh/wps/wcm/connect/ab8b334e-8c6f-4ff9-90b6-94135da559ca/Law%2BNo.%2B%2830%29%2Bof%2B2018%2BDPL.pdf?CVID=oFapPNI&MOD=AJPERES",
        "publication_date": "2018-07-12",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bahrain personal data law; controller and processor roles",
        "limitations": "Government hosted EDB translation reflects provisions through January 2019 and is unofficial. Arabic prevails. Current implementing decisions and amendments need checking for a specific workflow."
    },
    "I:BH-TELECOM-LAW": {
        "source_id": "I:BH-TELECOM-LAW",
        "region_id": "middle-east",
        "jurisdiction": "BH",
        "title": "Telecom laws and regulations",
        "publisher": "Ministry of Transportation and Telecommunications, Bahrain",
        "url": "https://www.mtt.gov.bh/index.php/telecom-laws-and-regulations",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Legislative Decree 48 of 2002 Telecommunications Law, amended 2017 and 2023; minister and TRA duties",
        "limitations": "TRA site returned 403 on 2026-11-05. Law text listed in Arabic only."
    },
    "I:ID-BANK-IT-2026": {
        "source_id": "I:ID-BANK-IT-2026",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "PADK 1 Tahun 2026 Penyelenggaraan Teknologi Informasi oleh Bank Umum",
        "publisher": "Otoritas Jasa Keuangan",
        "url": "https://ojk.go.id/id/regulasi/Pages/PADK-1-Tahun-2026-Penyelenggaraan-Teknologi-Informasi-oleh-Bank-Umum.aspx",
        "publication_date": "2026-01-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Current commercial bank IT governance data protection and overseas system authorisation framework",
        "limitations": "Primary indexed abstract read; live page timed out. Effective 1 March 2026, supersedes SEOJK 21/2017. Detailed Annex I to IV obligations are still waiting for source review. No specific permission or hosting conclusion inferred."
    },
    "I:ID-BSSN": {
        "source_id": "I:ID-BSSN",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "Badan Siber dan Sandi Negara",
        "publisher": "Badan Siber dan Sandi Negara",
        "url": "https://www.bssn.go.id/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Agency under the President; incident reporting service and government CSIRT listed",
        "limitations": "Publication date not shown. Home page navigation only."
    },
    "I:ID-LENDING": {
        "source_id": "I:ID-LENDING",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "POJK 40 Tahun 2024 Layanan Pendanaan Bersama Berbasis Teknologi Informasi",
        "publisher": "Financial Services Authority of Indonesia",
        "url": "https://ojk.go.id/id/regulasi/Pages/POJK-40-Tahun-2024-Layanan-Pendanaan-Bersama-Berbasis-Teknologi-Informasi.aspx",
        "publication_date": "2024-12-27",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "OJK framework for technology based joint funding, including intermediary role.",
        "limitations": "Entry gives effective date. Primary indexed abstract read; live open timed out. Do not extend P2P rules to every lender."
    },
    "I:ID-OJK": {
        "source_id": "I:ID-OJK",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "Task and Functions",
        "publisher": "Financial Services Authority of Indonesia",
        "url": "https://ojk.go.id/en/tentang-ojk/Pages/Tugas-dan-Fungsi.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "OJK regulatory scope in banking, insurance, financing and capital markets.",
        "limitations": "No reliable full publication date on the retrieved page. Do not infer that OJK replaces Bank Indonesia's payment remit."
    },
    "I:ID-PAYMENTS": {
        "source_id": "I:ID-PAYMENTS",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "Bank Indonesia strengthens structure of payment system industry",
        "publisher": "Bank Indonesia",
        "url": "https://www.bi.go.id/en/publikasi/ruang-media/news-release/Pages/sp_281626.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "PBI 10 of 2025 and PADG 32 of 2025 effective from 31 March 2026.",
        "limitations": "No reliable full publication date on the retrieved page. Announcement used to identify the current framework and third party risk focus. No financial projection or statistic used."
    },
    "I:ID-PDP": {
        "source_id": "I:ID-PDP",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "Law No. 27 of 2022 on Personal Data Protection",
        "publisher": "Ministry of Communication and Digital Affairs",
        "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/crc32/",
        "publication_date": "2022-10-17",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Identity and subject of the Indonesian personal data protection law.",
        "limitations": "Primary indexed law entry read; live open timed out. Detailed transfer mechanisms and implementing rules not asserted."
    },
    "I:ID-ROAD-LAW": {
        "source_id": "I:ID-ROAD-LAW",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "UU 22 Tahun 2009 Lalu Lintas dan Angkutan Jalan",
        "publisher": "JDIH DPR RI",
        "url": "https://jdih.dpr.go.id/setjen/detail-dokumen/tipe/uu/id/539",
        "publication_date": "2009-06-22",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Law metadata; Article 164 implemented by PM Perhubungan 60/2019 on goods transport by motor vehicle",
        "limitations": "Ministry of Transportation JDIH refused the connection; article text not read."
    },
    "I:ID-TELECOM-LAW": {
        "source_id": "I:ID-TELECOM-LAW",
        "region_id": "southeast-asia",
        "jurisdiction": "ID",
        "title": "Undang-Undang Nomor 36 Tahun 1999 tentang Telekomunikasi",
        "publisher": "Kementerian Komunikasi dan Digital (JDIH)",
        "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/564/t/undangundang+nomor+36+tahun+1999",
        "publication_date": "1999-09-08",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Article 11 Minister's permit for telecommunications operation; Article 33 spectrum permit",
        "limitations": "Later amendments (including by Law 6 of 2023) not read."
    },
    "I:IN-AI": {
        "source_id": "I:IN-AI",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "India AI Governance Guidelines",
        "publisher": "Press Information Bureau",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2228315&lang=2&reg=48",
        "publication_date": "2026-02-15",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Government guidance on accountability, understandable design, risk assessment and voluntary measures.",
        "limitations": "Policy guidance is not a blanket certification or new licence. Binding sector laws remain separate."
    },
    "I:IN-APP-SECURE": {
        "source_id": "I:IN-APP-SECURE",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Guidelines for Secure Application Design Development Implementation and Operations",
        "publisher": "CERT In",
        "url": "https://www.cert-in.org.in/PDF/Application_Security_Guidelines.pdf",
        "publication_date": "2024-01-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Secure development lifecycle application owner assurance and authentication practices",
        "limitations": "Primary PDF and dated regulator index read. Guidance especially relevant to government development and outsourcing; not a universal product licence. No vendor recommendation."
    },
    "I:IN-AUDIT-POLICY": {
        "source_id": "I:IN-AUDIT-POLICY",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Comprehensive Cyber Security Audit Policy Guidelines",
        "publisher": "CERT In",
        "url": "https://www.cert-in.org.in/Downloader?fileName=CIGU-2025-0002.pdf&pageid=6&type=2",
        "publication_date": "2025-07-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Audit approval confidentiality manual assessment mobile testing and ethical awareness assessment",
        "limitations": "Primary version 1.0 read, especially sections 8 13 and 15. Audit engagement guidance is not a universal security software licence or an endorsement of a provider."
    },
    "I:IN-BANK-LAW": {
        "source_id": "I:IN-BANK-LAW",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Banking Regulation Act 1949",
        "publisher": "India Code",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1885/1/A1949-10.pdf",
        "publication_date": "1949-03-10",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Section 22 banking company licensing by RBI",
        "limitations": "Foundational licence rule only, subject to the Act's exceptions. Does not establish the licence category or technology approval for a specific bank."
    },
    "I:IN-CERT": {
        "source_id": "I:IN-CERT",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Frequently Asked Questions on Cyber Security Directions of 28 April 2022",
        "publisher": "Indian Computer Emergency Response Team",
        "url": "https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf",
        "publication_date": "2022-05-18",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FAQ 29 to 40: incident contact, reporting, logging and time synchronisation.",
        "limitations": "FAQ publication date confirmed by PIB release of 18 May 2022. Read with directions; do not infer that every incident or every security product is within each provision."
    },
    "I:IN-CLOUD-EMPANEL": {
        "source_id": "I:IN-CLOUD-EMPANEL",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Stepwise Guide on Empanelment of Cloud Service Offerings",
        "publisher": "Ministry of Electronics and Information Technology",
        "url": "https://www.meity.gov.in/writereaddata/files/Stepwise%20guide%20on%20empanelment%20process.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "STQC audit service and location scope of MeitY empanelment and procuring department contract responsibility",
        "limitations": "Primary advisory guide steps 4 to 6 read. No reliable full issue date. Government cloud procurement scope, not every SaaS vendor. Current empanelment status must be verified."
    },
    "I:IN-DIGITAL-LENDING-2026": {
        "source_id": "I:IN-DIGITAL-LENDING-2026",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Government and RBI strengthen digital lending safeguards",
        "publisher": "Ministry of Finance via Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287195&lang=2&reg=48",
        "publication_date": "2026-07-21",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Current ministry confirmation of Digital Lending Directions 2025 and regulated entity LSP and DLA scope",
        "limitations": "Primary parliamentary reply read. Used for framework and role confirmation only. Current entity specific Credit Facilities Directions and detailed permission and data clauses remain pending."
    },
    "I:IN-DOT": {
        "source_id": "I:IN-DOT",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Telecommunication service authorisations and licence migration",
        "publisher": "Department of Telecommunications via Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2277786&lang=1&reg=3",
        "publication_date": "2026-06-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Authorisation portal under Telecommunications Act, 2023; new rules notified in June 2026.",
        "limitations": "Announcement supports the authorisation route only. Service specific eligibility must be checked in current rules."
    },
    "I:IN-DPDP": {
        "source_id": "I:IN-DPDP",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Digital Personal Data Protection Rules, 2025",
        "publisher": "Ministry of Electronics and Information Technology",
        "url": "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf",
        "publication_date": "2025-11-13",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Rule 1 provides staged commencement.",
        "limitations": "Gazette dated 13 November; ministry listing published 14 November 2025. Most operational rules have later commencement. Do not describe the full regime as already operative."
    },
    "I:IN-DPDP-PIB": {
        "source_id": "I:IN-DPDP-PIB",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "DPDP Rules, 2025 Notified",
        "publisher": "Press Information Bureau",
        "url": "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
        "publication_date": "2025-11-17",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Rules notified 14 November 2025; eighteen month period for phased compliance; Consent Managers must be Indian companies",
        "limitations": "Does not list which rule commences at which month; the MeitY rules PDF returned 403 on 2026-11-05."
    },
    "I:IN-EWB": {
        "source_id": "I:IN-EWB",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "E Way Bill System FAQs",
        "publisher": "Goods and Services Tax e Way Bill System",
        "url": "https://docs.ewaybillgst.gov.in/html/faq.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Rule 138 context, consignor, consignee and transporter responsibilities and required documents.",
        "limitations": "No reliable publication date. Some portal instructions are visibly old. Used only for workflow ownership; no thresholds, validity distance or current API rules asserted."
    },
    "I:IN-GST-CREDIT": {
        "source_id": "I:IN-GST-CREDIT",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "CGST Act section 16 and eligibility for input tax credit",
        "publisher": "Central Board of Indirect Taxes and Customs",
        "url": "https://taxinformation.cbic.gov.in/content-page/explore-act/1000285/1000001",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Invoice and supply evidence conditions for a registered recipient claiming input tax credit",
        "limitations": "Current primary publisher indexed text read; live page returned 502. No rate threshold credit eligibility for a specific expense or payment deadline asserted."
    },
    "I:IN-GST-DOCS": {
        "source_id": "I:IN-GST-DOCS",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "CGST Rules rule 36 documentary requirements for input tax credit",
        "publisher": "Central Board of Indirect Taxes and Customs",
        "url": "https://taxinformation.cbic.gov.in/content-page/explore-rules/1000123/1000001",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Tax document particulars and supplier statement matching for credit claims",
        "limitations": "Current primary publisher indexed text read; live page returned 502. No tax advice for an individual claim."
    },
    "I:IN-IA-2026": {
        "source_id": "I:IN-IA-2026",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Master Circular for Investment Advisers",
        "publisher": "Securities and Exchange Board of India",
        "url": "https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375291405.pdf",
        "publication_date": "2026-02-06",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Investment adviser records risk profiling compliance audit outsourcing governance and confidentiality",
        "limitations": "Applies to investment advisers. Do not extend these detailed obligations to all brokers funds or portfolio managers."
    },
    "I:IN-INS-OPS": {
        "source_id": "I:IN-INS-OPS",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Protection of Policyholders Interests Operations and Allied Matters of Insurers Regulations 2024",
        "publisher": "Insurance Regulatory and Development Authority of India",
        "url": "https://egazette.gov.in/WriteReadData/2024/253330.pdf",
        "publication_date": "2024-03-22",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Regulations 45 to 53 insurer outsourcing policy committee confidentiality and regulatory access",
        "limitations": "Outsourcing schedule excludes insurers engaged in reinsurance. Actual delegated contract approval comes from the insurer's policy; committee membership is not a statement that every member signs every contract."
    },
    "I:IN-IRDAI": {
        "source_id": "I:IN-IRDAI",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Insurance Regulatory and Development Authority Act, 1999",
        "publisher": "Government of India",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1893/1/A1999_41.pdf",
        "publication_date": "1999-12-29",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Section 14 insurance supervision; section 23A IFSC exclusion.",
        "limitations": "Used only for regulator boundary. Product specific current regulations require separate checks."
    },
    "I:IN-OSP": {
        "source_id": "I:IN-OSP",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Revised Guidelines for Other Service Providers",
        "publisher": "Department of Telecommunications",
        "url": "https://www.dot.gov.in/static/uploads/2025/08/4e6e21029dc45f42b4e1e57e6300fa72.pdf",
        "publication_date": "2021-06-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "OSP scope, voice based BPO services and architecture and security conditions.",
        "limitations": "Do not treat every IT service or software vendor as an OSP. Verify later changes for the actual service."
    },
    "I:IN-PAY-DATA": {
        "source_id": "I:IN-PAY-DATA",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Frequently asked questions on Storage of Payment System Data",
        "publisher": "Reserve Bank of India",
        "url": "https://systemhealth.rbi.org.in/Scripts/FAQDisplay.aspx_Id%3D130%281%29.html",
        "publication_date": "2019-06-26",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "PSO responsibility payment data storage scope and system audit evidence",
        "limitations": "Official RBI archived page. Check subsequent directions and the stated cross border exceptions. Never translate this payment data rule into a rule for all SaaS data."
    },
    "I:IN-PSS": {
        "source_id": "I:IN-PSS",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Payment and Settlement Systems Act, 2007",
        "publisher": "Government of India",
        "url": "https://financialservices.gov.in/sites/default/files/Act-Policies/2026-01/Payment-and-Settlement-Systems-Act_2007.pdf",
        "publication_date": "2007-12-20",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Sections 4 and 34B: payment system authorisation and IFSC boundary.",
        "limitations": "Check statutory exceptions and IFSC scope. Does not establish that selling payment software is operating a payment system."
    },
    "I:IN-RBI-OUTSOURCE": {
        "source_id": "I:IN-RBI-OUTSOURCE",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Reserve Bank of India (Commercial Banks: Managing Risks in Outsourcing) Directions, 2025",
        "publisher": "Reserve Bank of India",
        "url": "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13139",
        "publication_date": "2025-11-28",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Paragraphs 3 to 5, 9, 10, 53 and 57: entity scope, material IT outsourcing and governance.",
        "limitations": "Official RBI page rechecked 2026-11-05 (RBI/DOR/2025-26/171). Applies to commercial banks other than Small Finance Banks, Local Area Banks, Payments Banks and Regional Rural Banks; separate directions cover those and other entity types. Check amendments before release."
    },
    "I:IN-SEBI": {
        "source_id": "I:IN-SEBI",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "Updated list of SEBI regulations",
        "publisher": "Securities and Exchange Board of India",
        "url": "https://sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=2&smid=0&ssid=3",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Separate instruments for advisers, research analysts, brokers, portfolio managers and funds.",
        "limitations": "Live index has no single publication date. Identifies instruments only; does not validate licensing requirements or every underlying rule."
    },
    "I:IN-TRAI": {
        "source_id": "I:IN-TRAI",
        "region_id": "india",
        "jurisdiction": "IN",
        "title": "TRAI strengthens consumer protection with amendments to TCCCPR, 2018",
        "publisher": "Ministry of Communications via Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102413&lang=2&reg=48",
        "publication_date": "2025-02-12",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Commercial communications framework: registered entities, preferences and consent.",
        "limitations": "Announcement rather than consolidated regulations. No detailed number series or timing requirement asserted."
    },
    "I:KW-CBK-ENTITIES": {
        "source_id": "I:KW-CBK-ENTITIES",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "CBK Supervision: regulated entities",
        "publisher": "Central Bank of Kuwait",
        "url": "https://www.cbk.gov.kw/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Banks, finance, investment, exchange, credit information and e-payment companies",
        "limitations": "Publication date not shown. Home page navigation."
    },
    "I:KW-CITRA": {
        "source_id": "I:KW-CITRA",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "CITRA",
        "publisher": "Communication and Information Technology Regulatory Authority",
        "url": "https://citra.gov.kw/sites/en/Pages/default.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Operator licensing, spectrum and numbering, .kw domain",
        "limitations": "Publication date not shown. Navigation page."
    },
    "I:KW-CITRA-CYBER": {
        "source_id": "I:KW-CITRA-CYBER",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "Cybersecurity and Emergency Response",
        "publisher": "Communication and Information Technology Regulatory Authority",
        "url": "https://www.citra.gov.kw/sites/en/Pages/cybersecurity.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "National level cybersecurity duties; National Cybersecurity Strategy 2017 to 2020 listed",
        "limitations": "Publication date not shown. No dedicated cybersecurity law described."
    },
    "I:KW-CMA": {
        "source_id": "I:KW-CMA",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "Law 7 of 2010 establishing the Capital Markets Authority and regulating securities activities",
        "publisher": "Capital Markets Authority of Kuwait",
        "url": "https://www.cma.gov.kw/en/web/cma/cma-handbook",
        "publication_date": "2010-02-28",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Capital Markets Authority mandate under Article 2 and securities activity remit",
        "limitations": "Current consolidated page includes amendments with future commencement. No future amendment is presented as already effective and no detailed obligation is inferred."
    },
    "I:KW-INSURANCE": {
        "source_id": "I:KW-INSURANCE",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "Executive bylaws of Law 125 of 2019 regulating insurance",
        "publisher": "Insurance Regulatory Unit of Kuwait",
        "url": "https://www.iru.gov.kw/ByLaws",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 20 and 21 Insurance Regulatory Unit and insurance supervision",
        "limitations": "Current Arabic regulator text read. No translation treated as authoritative and no specific licence condition asserted."
    },
    "I:KW-PAYMENTS": {
        "source_id": "I:KW-PAYMENTS",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "Instructions for Regulating the Electronic Payment of Funds",
        "publisher": "Central Bank of Kuwait",
        "url": "https://www.cbk.gov.kw/en/supervision/e-payment-services",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "May 2023 payment instructions under Electronic Transactions Law 20 of 2014; governance security and continuity",
        "limitations": "Undated current official overview specifies May 2023 issuance. Detailed licence type and subsequent instructions require checking."
    },
    "I:KW-PDP": {
        "source_id": "I:KW-PDP",
        "region_id": "middle-east",
        "jurisdiction": "KW",
        "title": "Decision 26 of 2024 issuing the Data Privacy Protection Regulation",
        "publisher": "Communication and Information Technology Regulatory Authority",
        "url": "https://www.citra.gov.kw/sites/ar/Pages/DecisionsDetails.aspx?id=6",
        "publication_date": "2024-02-07",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Decision replaces the regulation under Decision 42 of 2021",
        "limitations": "Arabic official decision read. Attached regulation's activity and entity scope still needs checking. Do not infer an economy wide obligation from the old 2021 English PDF."
    },
    "I:MY-APAD": {
        "source_id": "I:MY-APAD",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Agensi Pengangkutan Awam Darat",
        "publisher": "Agensi Pengangkutan Awam Darat",
        "url": "https://www.apad.gov.my/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Goods vehicle operator licence and goods vehicle permit services",
        "limitations": "Publication date not shown. The page does not name the governing Act."
    },
    "I:MY-BNM": {
        "source_id": "I:MY-BNM",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Supervision",
        "publisher": "Bank Negara Malaysia",
        "url": "https://www.bnm.gov.my/supervision",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Banking and insurance and takaful supervisory responsibilities.",
        "limitations": "No reliable full publication date on the retrieved page. Does not cover every nonbank lender or every capital market service."
    },
    "I:MY-CUSTOMER-DATA": {
        "source_id": "I:MY-CUSTOMER-DATA",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Management of Customer Information and Permitted Disclosures",
        "publisher": "Bank Negara Malaysia",
        "url": "https://www.bnm.gov.my/documents/20124/938039/MCIPD_PD_2025.pdf",
        "publication_date": "2025-10-31",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Part B customer information lifecycle policies for FSPs; Part C permitted disclosure controls only for defined financial institutions.",
        "limitations": "Primary PDF checked 3 November 2026. Paragraphs 2.1, 2.2 and 5.2 distinguish FSPs from financial institutions. Insurer and takaful lifecycle policies use Part B paragraph 10.6; do not extend Part C consent conditions to them."
    },
    "I:MY-CYBER-APPLICATION": {
        "source_id": "I:MY-CYBER-APPLICATION",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Cyber Security Service Provider licence application guideline",
        "publisher": "National Cyber Security Agency",
        "url": "https://www.nacsa.gov.my/application-licensing.php",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Application documents qualification experience and responsible person",
        "limitations": "Live primary page. Provider application responsible person is not the buyer contract approver; no universal buyer title asserted."
    },
    "I:MY-CYBER-LICENCE": {
        "source_id": "I:MY-CYBER-LICENCE",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Cyber Security Service Provider Licensing FAQ",
        "publisher": "National Cyber Security Agency",
        "url": "https://www.nacsa.gov.my/doc/FAQ%20LICENSING%20SERVICE%20PROVIDER.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Act 854 and P.U. A 221/2024 service definitions scope exclusions and licence route",
        "limitations": "Live primary PDF. No reliable full publication date. Do not extend the two licensed service categories to every security software product; check statutory exclusions."
    },
    "I:MY-E-MONEY": {
        "source_id": "I:MY-E-MONEY",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Electronic Money policy document",
        "publisher": "Bank Negara Malaysia",
        "url": "https://www.bnm.gov.my/documents/20124/943361/27012025_Revised_E-Money_PD_v2.pdf",
        "publication_date": "2025-01-31",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "E-money issuer board charter reserved decisions and white label approval",
        "limitations": "Primary PDF read. E-money issuer category only, not every payment service or expense software vendor."
    },
    "I:MY-MCMC-LICENCES": {
        "source_id": "I:MY-MCMC-LICENCES",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Suruhanjaya Komunikasi dan Multimedia Malaysia",
        "publisher": "Malaysian Communications and Multimedia Commission",
        "url": "https://www.mcmc.gov.my/en/home",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Licence application process; individual and class licence registers; spectrum assignment",
        "limitations": "Publication date not shown. The page does not name the Communications and Multimedia Act 1998."
    },
    "I:MY-OUTSOURCE": {
        "source_id": "I:MY-OUTSOURCE",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Outsourcing policy document BNM/RH/PD 028-93",
        "publisher": "Bank Negara Malaysia",
        "url": "https://www.bnm.gov.my/documents/20124/938039/PD_Outsourcing_20191023.pdf/115dc006-4220-44ff-e443-7dc6e9a9a2f5?t=1592250636323",
        "publication_date": "2019-10-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Board framework and internal approval evidence; material outsourcing review and exceptions",
        "limitations": "Primary PDF read; current BNM bank and insurance index still lists this version. Apply only to listed institutions and consider current RMiT interaction, affiliate exceptions and local branch scope."
    },
    "I:MY-PDPA": {
        "source_id": "I:MY-PDPA",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Application and non application of the Personal Data Protection Act",
        "publisher": "Department of Personal Data Protection Malaysia",
        "url": "https://www.pdp.gov.my/en/akta/application-and-non-application-of-the-act/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Commercial transaction scope and federal and state government exclusions.",
        "limitations": "No reliable full publication date on the retrieved page. Used only for scope. Read Act 709 as amended and current commencement instruments before specific obligations."
    },
    "I:MY-RMIT-2026": {
        "source_id": "I:MY-RMIT-2026",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "Risk Management in Technology BNM/RH/PD 028-98",
        "publisher": "Bank Negara Malaysia",
        "url": "https://www.bnm.gov.my/documents/20124/938039/pd-rmit-sep26.pdf",
        "publication_date": "2026-09-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Board technology committee; first public cloud critical system consultation and later notification conditions",
        "limitations": "Current primary PDF. Effective and transitional provisions vary; Part C excludes designated payment system operators, eligible e-money issuers, nonbank merchant acquirers and intermediary remittance institutions. No blanket bank cloud approval claim."
    },
    "I:MY-SC": {
        "source_id": "I:MY-SC",
        "region_id": "southeast-asia",
        "jurisdiction": "MY",
        "title": "About the Securities Commission Malaysia",
        "publisher": "Securities Commission Malaysia",
        "url": "https://www.sc.com.my/about/about/about-the-sc",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Capital market remit and Capital Markets and Services Act 2007.",
        "limitations": "No reliable full publication date on the retrieved page. Entity and activity licensing must be checked separately."
    },
    "I:OM-BANK": {
        "source_id": "I:OM-BANK",
        "region_id": "middle-east",
        "jurisdiction": "OM",
        "title": "Circular BM 1211 on Banking Law under Royal Decree 2/2025",
        "publisher": "Central Bank of Oman",
        "url": "https://cbo.gov.om/sites/assets/Documents/Global/Circulars/2025/2025-01-20%20BM%201211%20-%20Issue%20of%20Banking%20Law%20%28Royal%20Decree%20No.%202-2025%29.pdf",
        "publication_date": "2025-01-20",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "2025 banking law issued to licensed banks finance leasing money exchange and payment providers",
        "limitations": "Circular confirms new law and continuing compatible instructions. It does not itself establish detailed authorisation requirements for every fintech activity."
    },
    "I:OM-CYBER-TRANSFER": {
        "source_id": "I:OM-CYBER-TRANSFER",
        "region_id": "middle-east",
        "jurisdiction": "OM",
        "title": "Accreditation Program and current authority transfer notices",
        "publisher": "Ministry of Transport Communications and Information Technology",
        "url": "https://www.mtcit.gov.om/media-4/projects-initiatives-12/program-89/accreditation-program-381",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Security accreditation transfer to CDC and cloud hosting regulation transfer to TRA",
        "limitations": "Live primary notice read. Page bears old launch date and current site footer; neither is a verified date of transfer. Linked circular is an image PDF with no extracted text. Current CDC procedures remain pending."
    },
    "I:OM-FSA": {
        "source_id": "I:OM-FSA",
        "region_id": "middle-east",
        "jurisdiction": "OM",
        "title": "Establishment of the Financial Services Authority under Royal Decree 20/2024",
        "publisher": "Financial Services Authority of Oman",
        "url": "https://fsa.gov.om/Home/News/9631",
        "publication_date": "2024-03-31",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FSA remit includes capital markets and insurance",
        "limitations": "Regulator press release on remit. Detailed licensing rules and subsequent changes must be checked for the activity."
    },
    "I:OM-PDP": {
        "source_id": "I:OM-PDP",
        "region_id": "middle-east",
        "jurisdiction": "OM",
        "title": "Royal Decree 68/2026 amending the Personal Data Protection Law",
        "publisher": "Ministry of Transport Communications and Information Technology",
        "url": "https://www.mtcit.gov.om/library-3/legislations-policies-8/laws-75/royal-decree-68-2026-amending-some-provisions-of-the-personal-data-protection-law-1481",
        "publication_date": "2026-09-06",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "September 2026 amendments change scope and exemptions; automated processing provisions",
        "limitations": "Official ministry summary and linked Arabic decree checked. No specific permit or consent requirement inferred from the summary."
    },
    "I:OM-TRA": {
        "source_id": "I:OM-TRA",
        "region_id": "middle-east",
        "jurisdiction": "OM",
        "title": "Telecommunications Regulatory Authority",
        "publisher": "Telecommunications Regulatory Authority, Oman",
        "url": "https://www.tra.gov.om/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Licensed and authorised companies list; spectrum, type approval, number portability regulation",
        "limitations": "Publication date not shown."
    },
    "I:PH-BSP": {
        "source_id": "I:PH-BSP",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "Governance of the Bank",
        "publisher": "Bangko Sentral ng Pilipinas",
        "url": "https://www.bsp.gov.ph/Pages/AboutTheBank/WhoWeAre/OrganizationAndGovernance/GovernanceOfTheBank.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Banks, supervised financial institutions and payment system oversight.",
        "limitations": "No reliable full publication date on the retrieved page. Not all lenders or insurers are BSP regulated."
    },
    "I:PH-CYBERCRIME-IRR": {
        "source_id": "I:PH-CYBERCRIME-IRR",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "DOJ Rules and Regulations Implementing Republic Act No. 10175",
        "publisher": "Supreme Court of the Philippines E-Library",
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/71685",
        "publication_date": "2015-08-12",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Section 12 data preservation six months; Sections 26 and 27 CICC and national cybersecurity plan",
        "limitations": "DICT, CICC and Official Gazette sites returned 403 on 2026-11-05."
    },
    "I:PH-DPA": {
        "source_id": "I:PH-DPA",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "Republic Act 10173: Data Privacy Act of 2012",
        "publisher": "National Privacy Commission",
        "url": "https://privacy.gov.ph/data-privacy-act/",
        "publication_date": "2012-08-15",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Sections 11, 12 and 20 on lawful processing and security.",
        "limitations": "Statutory exclusions, sensitive information rules and current implementing instruments require scope review."
    },
    "I:PH-INSURANCE": {
        "source_id": "I:PH-INSURANCE",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "Mandate, objectives and functions",
        "publisher": "Insurance Commission Philippines",
        "url": "https://site.insurance.gov.ph/about/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Code and Insurance Commission remit.",
        "limitations": "No reliable full publication date on the retrieved page. Not a licence determination for a software provider."
    },
    "I:PH-LENDING": {
        "source_id": "I:PH-LENDING",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "Frequently asked questions on lending companies",
        "publisher": "Securities and Exchange Commission Philippines",
        "url": "https://www.sec.gov.ph/wp-content/uploads/2019/11/2019FAQ_LendingCompanies.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Lending Company Regulation Act RA 9474 and SEC certificate of authority.",
        "limitations": "No reliable full publication date on the retrieved page. Undated FAQ. Used only for basic entity boundary; no capital requirement or current platform procedure asserted."
    },
    "I:PH-LTFRB-TRUCKS": {
        "source_id": "I:PH-LTFRB-TRUCKS",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "LTFRB Memorandum Circular No. 98-027 Franchise for dump trucks and other private vehicles used for hire",
        "publisher": "Supreme Court of the Philippines E-Library",
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/11/43896",
        "publication_date": "1998-09-25",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Franchise requirement for trucks rented out for a fee",
        "limitations": "LTFRB site not reachable; check later issuances."
    },
    "I:PH-RA7925": {
        "source_id": "I:PH-RA7925",
        "region_id": "southeast-asia",
        "jurisdiction": "PH",
        "title": "Republic Act No. 7925 (Public Telecommunications Policy Act)",
        "publisher": "Supreme Court of the Philippines E-Library",
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/3071",
        "publication_date": "1995-03-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Section 16 franchise requirement and CPCN; Section 5 NTC as principal administrator",
        "limitations": "NTC and Official Gazette sites returned 403 on 2026-11-05."
    },
    "I:QA-CRA": {
        "source_id": "I:QA-CRA",
        "region_id": "middle-east",
        "jurisdiction": "QA",
        "title": "Communications Regulatory Authority",
        "publisher": "Communications Regulatory Authority, Qatar",
        "url": "https://www.cra.gov.qa/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Regulator of telecommunications, ICT, postal and digital media access; Emiri Decree 42 of 2014; licensing",
        "limitations": "Publication date not shown."
    },
    "I:QA-CYBER-ACCREDITATION": {
        "source_id": "I:QA-CYBER-ACCREDITATION",
        "region_id": "middle-east",
        "jurisdiction": "QA",
        "title": "NISCF General Policy for National Accreditation V1.0",
        "publisher": "National Cyber Security Agency",
        "url": "https://ncsa.gov.qa/shared/document_library/94787172324409/33000/8826/1.0~c7786091-54da-4189-9dac-2b356f805517?filename=NCSA-NISCF-ACCR-GPNA-V1.0+%284%29.pdf&mimetype=application%2Fpdf",
        "publication_date": "2023-09-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "NISCF accreditation authority application governance and evidence requirements",
        "limitations": "Primary PDF text read. Effective 1 January 2024 with re-accreditation transition. Scheme participation is not evidence of a universal trading licence requirement. Current service module and buyer procurement scope still need checks."
    },
    "I:QA-PDP": {
        "source_id": "I:QA-PDP",
        "region_id": "middle-east",
        "jurisdiction": "QA",
        "title": "Law No. 13 of 2016 on Protecting Personal Data Privacy",
        "publisher": "National Cyber Security Agency",
        "url": "https://ncsa.gov.qa/shared/document_library/94787172324409/33000/8821/1.0~735ebb9c-e29e-4acb-a7ed-96449884a20b?filename=Law+No.+%2813%29+of+2016+on+Protecting+Personal+Data+Privacy.pdf&mimetype=application%2Fpdf",
        "publication_date": "2016-11-03",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 2 electronic processing scope; controller and processor distinction",
        "limitations": "Regulator hosted English translation expressly says it is not the official Gazette text. Confirm Arabic law and the entity's regime, including whether separate QFC rules apply."
    },
    "I:QA-QCB": {
        "source_id": "I:QA-QCB",
        "region_id": "middle-east",
        "jurisdiction": "QA",
        "title": "Supervision Sector",
        "publisher": "Qatar Central Bank",
        "url": "https://www.qcb.gov.qa/en/Supervision/pages/supervision-sector.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "QCB supervision of banks insurance fintech and other institutions; Law 13 of 2012",
        "limitations": "Primary publisher search extract read; direct page fetch timed out. QFC authorisation is separately sourced. No detailed outsourcing or licence conditions asserted."
    },
    "I:QA-QFCRA": {
        "source_id": "I:QA-QFCRA",
        "region_id": "middle-east",
        "jurisdiction": "QA",
        "title": "About Us",
        "publisher": "Qatar Financial Centre Regulatory Authority",
        "url": "https://www.qfcra.com/about-us/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "QFCRA authorises financial services in or from QFC under Law 7 of 2005",
        "limitations": "Official publisher search extract read; live fetch returned a server error. Does not establish which regime a named company uses."
    },
    "I:SA-AI-ETHICS": {
        "source_id": "I:SA-AI-ETHICS",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "AI Ethics Principles",
        "publisher": "Saudi Data and AI Authority",
        "url": "https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "AI lifecycle accountability stakeholder acceptance and monitoring",
        "limitations": "Primary PDF read and current SDAIA regulatory index checked. No reliable full publication date. Presented as framework guidance, not a new statutory licence or guarantee of compliance."
    },
    "I:SA-BANK-LICENCE": {
        "source_id": "I:SA-BANK-LICENCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Banking Control Law Article 3",
        "publisher": "Ministry of Investment, official translation of Saudi law",
        "url": "https://misa.gov.sa/app/uploads/2025/08/Banking-Control-Law.pdf",
        "publication_date": "1966-06-12",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank application to SAMA and statutory licensing route",
        "limitations": "Official government hosted English translation. Historical institutional names retained in text; current supervisory authority is Saudi Central Bank. Not a licence application guide."
    },
    "I:SA-BANK-OUTSOURCE": {
        "source_id": "I:SA-BANK-OUTSOURCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Rules on Outsourcing",
        "publisher": "Saudi Central Bank",
        "url": "https://rulebook.sama.gov.sa/en/rules-outsourcing",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank outsourcing approval non-objection data confidentiality and assurance evidence",
        "limitations": "Live primary rulebook read. Banks only. Foreign branches and overseas service providers have additional conditions. No universal software purchase approval asserted."
    },
    "I:SA-CLOUD": {
        "source_id": "I:SA-CLOUD",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Cloud Computing Service Provisioning Regulations and guides decision 506/1445",
        "publisher": "Communications, Space and Technology Commission",
        "url": "https://www.cst.gov.sa/en/regulations-and-licenses/decisions/Regulation-1482",
        "publication_date": "2023-10-08",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Version 4 regulations and version 5 provider guide supersede the older framework.",
        "limitations": "Used for current instrument naming only. Cloud service classification and registration require separate review."
    },
    "I:SA-CMA": {
        "source_id": "I:SA-CMA",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Frequently asked questions for implementing regulations",
        "publisher": "Capital Market Authority Saudi Arabia",
        "url": "https://cma.gov.sa/en/RulesRegulations/FAQ/Pages/FAQs.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Saudi CMA powers under the Capital Market Law.",
        "limitations": "No reliable full publication date on the retrieved page. Do not confuse with the UAE Capital Market Authority."
    },
    "I:SA-CUSTOMS-AUTH": {
        "source_id": "I:SA-CUSTOMS-AUTH",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Customs Broker Authorization",
        "publisher": "Zakat Tax and Customs Authority",
        "url": "https://www.zatca.gov.sa/en/eServices/Pages/eServices-235.aspx",
        "publication_date": "2021-07-30",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Importer or exporter delegation to broker with scope duration and licence details",
        "limitations": "Live primary service page. Published date is service release date. Customs workflow does not mean a freight software supplier itself needs a customs broker licence."
    },
    "I:SA-ECC": {
        "source_id": "I:SA-ECC",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Essential Cybersecurity Controls ECC 2 2024",
        "publisher": "National Cybersecurity Authority",
        "url": "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/",
        "publication_date": "2025-07-31",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Identity and current edition of Essential Cybersecurity Controls.",
        "limitations": "Date is official page publication. No blanket all private business mandate or detailed control asserted; scope must be established."
    },
    "I:SA-ECC-CONTROLS": {
        "source_id": "I:SA-ECC-CONTROLS",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Essential Cybersecurity Controls ECC 2 2024 full English text",
        "publisher": "National Cybersecurity Authority",
        "url": "https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Scoped technology development and cybersecurity control requirements",
        "limitations": "Final PDF linked by current NCA ECC page, not the consultation copy. Read applicability and relevant controls before use. No full day of issue in document. Government and critical infrastructure scope is not all private business."
    },
    "I:SA-FIN-OUTSOURCE": {
        "source_id": "I:SA-FIN-OUTSOURCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Rules on Outsourcing for Finance Companies",
        "publisher": "Saudi Central Bank",
        "url": "https://rulebook.sama.gov.sa/en/rules-outsourcing-finance-companies",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Finance company board policy materiality non-objection confidentiality and provider assurance",
        "limitations": "Live primary rulebook read. Finance companies in scope only; no assumption that all lending software or bank lending uses this regime."
    },
    "I:SA-FINANCE": {
        "source_id": "I:SA-FINANCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Compliance and internal audit principles for finance companies",
        "publisher": "Saudi Central Bank",
        "url": "https://sama.gov.sa/en-us/mediacenter/news/pages/news-1044.aspx",
        "publication_date": "2024-10-02",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "SAMA finance company supervision and board and executive responsibilities for compliance and internal audit.",
        "limitations": "Primary indexed official notice read; live open timed out. Only the named finance and refinance company categories."
    },
    "I:SA-INS-LICENCE": {
        "source_id": "I:SA-INS-LICENCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Apply for a License",
        "publisher": "Insurance Authority",
        "url": "https://www.ia.gov.sa/en/apply-for-licenses",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Authority categories forms and required application documents",
        "limitations": "Live primary authority page read. No assertion that a generic vendor contract is a regulated outsourced key function."
    },
    "I:SA-INS-OUTSOURCE": {
        "source_id": "I:SA-INS-OUTSOURCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Outsourcing of Critical Functions",
        "publisher": "Insurance Authority",
        "url": "https://www.ia.gov.sa/en/eservices-ia/service-details/Assignment-of-essential-tasks",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Authority no-objection route for licensed company key functions",
        "limitations": "Live primary authority page read. No assertion that a generic vendor contract is a regulated outsourced key function."
    },
    "I:SA-INSURANCE": {
        "source_id": "I:SA-INSURANCE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "About the Insurance Authority",
        "publisher": "Insurance Authority Saudi Arabia",
        "url": "https://www.ia.gov.sa/en/about-ia/about",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Authority regulation, supervision and licensing remit.",
        "limitations": "No reliable full publication date on the retrieved page. Do not use the older SAMA insurance supervision attribution. Current product regulations still need scope checks."
    },
    "I:SA-INVOICE": {
        "source_id": "I:SA-INVOICE",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Electronic invoice rollout phases",
        "publisher": "Zakat, Tax and Customs Authority",
        "url": "https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Generation phase and integration phase; integration is notified by taxpayer waves.",
        "limitations": "No reliable full publication date on the retrieved page. No universal integration deadline, tax rate or revenue threshold asserted."
    },
    "I:SA-MSOC-FRAMEWORK": {
        "source_id": "I:SA-MSOC-FRAMEWORK",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Regulatory Framework for Licensing Managed Security Operations Center Services RFMSOC 1 2024",
        "publisher": "National Cybersecurity Authority",
        "url": "https://cdn.nca.gov.sa/api/public/cms/files/8417b9fe-8066-47f5-8282-bb1d6ddbfbf5_rfmsoc-EN.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "MSOC licensing applicable cyber controls annual compliance evidence and subcontracting approval",
        "limitations": "Primary indexed provisions 6.23 and 7 read; alternate official PDF confirms identity but has incomplete text extraction. No unsupported data residency or tier customer scope claim. Arabic is authoritative. Not the March 2026 general services consultation draft."
    },
    "I:SA-PAY-IMPLEMENTING": {
        "source_id": "I:SA-PAY-IMPLEMENTING",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Implementing Regulations of Payments and Payment Services Law Article 27",
        "publisher": "Saudi Central Bank",
        "url": "https://rulebook.sama.gov.sa/en/implementing-regulations-payments-and-payment-services-law",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Payment licensee material outsourcing non-objection retained senior responsibility and controls",
        "limitations": "Live primary rulebook read. Scope and exceptions of law apply. This note does not establish a data storage location."
    },
    "I:SA-PAYMENTS": {
        "source_id": "I:SA-PAYMENTS",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Law of Payments and Payment Services: Article 7",
        "publisher": "Saudi Central Bank",
        "url": "https://www.rulebook.sama.gov.sa/en/article-7-24",
        "publication_date": "2021-10-28",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "SAMA payment system and service supervision and licensing powers.",
        "limitations": "Use with current implementing regulations; no assertion that every software supplier is a payment provider."
    },
    "I:SA-SAMA": {
        "source_id": "I:SA-SAMA",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Saudi Central Bank Law",
        "publisher": "Saudi Central Bank",
        "url": "https://sama.gov.sa/en-US/About/Pages/bank-law.aspx",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 4 financial institution and payment supervisory powers.",
        "limitations": "No reliable full publication date on the retrieved page. Relevant sector laws determine the entity scope. Insurance remit is separately mapped to the Insurance Authority."
    },
    "I:SA-SMS-RULES": {
        "source_id": "I:SA-SMS-RULES",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Regulations of the Provision of the Short Messaging Service SMS",
        "publisher": "Communications Space and Technology Commission",
        "url": "https://www.cst.gov.sa/en/regulations-and-licenses/regulations/Document-504",
        "publication_date": "2022-04-20",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Separate SMS service framework under decision 484/1443",
        "limitations": "Current primary regulation page read. Detailed attached conditions not extracted; only activity framework and scope asserted. No inferred sending hours consent exemption or sender identifier format."
    },
    "I:SA-TELECOM": {
        "source_id": "I:SA-TELECOM",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Telecommunications and Information Technology Bylaw",
        "publisher": "Communications Space and Technology Commission",
        "url": "https://www.cst.gov.sa/en/regulations-and-licenses/acts-and-bylaws/bylaws/telecommunications-and-information-technology-bylaw",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 6 licence registration and permit classification; Article 58 user information duties",
        "limitations": "Undated current regulator text accessed on review date. Exact service classification and subordinate rules require separate checking."
    },
    "I:SA-TRANSFER": {
        "source_id": "I:SA-TRANSFER",
        "region_id": "middle-east",
        "jurisdiction": "SA",
        "title": "Regulation on Personal Data Transfer outside the Kingdom",
        "publisher": "Saudi Data and AI Authority",
        "url": "https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL2/!ut/p/z0/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziPR1dzTwMgw2MDMOcTA3MjH39TE29jY0MQsz1g1Pz9L30o_ArAppiVOTr7JuuH1WQWJKhm5mXlq8fEeAS4GOkX5DtHg4A45XaIQ!!/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 2 requires scope and protection checks for overseas personal data transfers.",
        "limitations": "No reliable full publication date on the retrieved page. Read with Personal Data Protection Law and implementing regulations; no blanket local hosting requirement inferred."
    },
    "I:SG-ADVICE-RECORDS": {
        "source_id": "I:SG-ADVICE-RECORDS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Notice FAA-N16 Recommendations on Investment Products",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/regulation/notices/notice-faa-n16",
        "publication_date": "2025-12-29",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Know your client needs analysis customer knowledge assessment and records",
        "limitations": "Last revised date. Applies to stated advisers representatives and exempt service companies. No assumption that fund management or execution alone is financial advice."
    },
    "I:SG-ADVISERS": {
        "source_id": "I:SG-ADVISERS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Financial adviser's licence",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/regulation/capital-markets/apply-for-licensing-or-registration-of-capital-market-entities/financial-advisers",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Financial Advisers Act 2001 regulated activity and exemption boundary.",
        "limitations": "No reliable full publication date on the retrieved page. Investment advice is distinct from general financial software."
    },
    "I:SG-AI": {
        "source_id": "I:SG-AI",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Updated Model AI Governance Framework for Agentic AI",
        "publisher": "Infocomm Media Development Authority",
        "url": "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2026/updated-model-ai-governance-framework-for-agentic-ai",
        "publication_date": "2026-05-20",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Guidance on human accountability and controls for agent deployment.",
        "limitations": "Primary indexed extract read; live open returned a script challenge. Guidance, not a mandatory certification."
    },
    "I:SG-BANK-LICENCE": {
        "source_id": "I:SG-BANK-LICENCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Banking Act 1970 section 7",
        "publisher": "Singapore Statutes Online",
        "url": "https://sso.agc.gov.sg/Act/BA1970?ProvIds=pr7-",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank licence application to MAS and conditions",
        "limitations": "Primary indexed current version at 7 October 2026 read. Subject to section 55S and the Act's scope. Does not license a software supplier."
    },
    "I:SG-BANK-OUTSOURCE": {
        "source_id": "I:SG-BANK-OUTSOURCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "MAS Notice 658 Management of Outsourced Relevant Services for Banks",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/-/media/mas-media-library/regulation/notices/bd/notice-658/mas-notice-658---4.pdf?hash=F4A9B72C07037B0DB0E32C6FEF3B8CD5&sc_lang=en",
        "publication_date": "2023-12-11",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank outsourcing materiality approval due diligence customer information and contractual control",
        "limitations": "Effective 11 December 2024. Applies to banks; merchant banks have Notice 1121. Not every software purchase is an outsourced relevant service."
    },
    "I:SG-CUSTOMS": {
        "source_id": "I:SG-CUSTOMS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Obtain a Customs Import Permit",
        "publisher": "Singapore Customs",
        "url": "https://www.customs.gov.sg/doing-business/import-operations/import-procedures/obtain-a-customs-import-permit/",
        "publication_date": "2026-02-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Import permit, Customs account and declaring agent workflow.",
        "limitations": "Page update date. Exceptions and controlled goods requirements remain activity specific."
    },
    "I:SG-CYBER": {
        "source_id": "I:SG-CYBER",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Cybersecurity Act",
        "publisher": "Cyber Security Agency of Singapore",
        "url": "https://www.csa.gov.sg/legislation/cybersecurity-act/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Licensing distinction for penetration testing and managed SOC monitoring.",
        "limitations": "No reliable full publication date on the retrieved page. Live page used for service scope only. Other cybersecurity obligations and amended designation regimes require separate applicability review."
    },
    "I:SG-CYBER-CONDITIONS": {
        "source_id": "I:SG-CYBER-CONDITIONS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Closing note and updated cybersecurity licence conditions",
        "publisher": "Cyber Security Agency of Singapore",
        "url": "https://www.csa.gov.sg/legislation/consultations/closing-note-to-the-consultation-on-the-licensing-framework-for-cybersecurity-service-providers/",
        "publication_date": "2026-02-25",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Customer information purpose limitation written consent exceptions and no mandatory DPTM",
        "limitations": "Final closing note with operative condition text, not a consultation proposal. Standalone conditions PDF returned 404, so scope is cross checked against current CSRO FAQ. DPTM is not a mandatory certification in the final response."
    },
    "I:SG-CYBER-FAQ": {
        "source_id": "I:SG-CYBER-FAQ",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Cybersecurity service provider licensing FAQ",
        "publisher": "Cybersecurity Services Regulation Office",
        "url": "https://www.csro.gov.sg/resources/faq/",
        "publication_date": "2026-09-29",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Software only boundary licence verification certification scope and service records",
        "limitations": "Live primary page. Applies to the defined licensed services; software suppliers are not licensed solely because their tools support providers."
    },
    "I:SG-CYBER-LICENCE": {
        "source_id": "I:SG-CYBER-LICENCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Apply for Licence",
        "publisher": "Cybersecurity Services Regulation Office",
        "url": "https://www.csro.gov.sg/how-to/apply-for-licence/",
        "publication_date": "2026-07-30",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Licensable services licence route key officers and CTM certification grace period",
        "limitations": "Live primary page. Licence application and provider responsibility are distinct from the customer purchase approval. CTM grace runs to 31 December 2026."
    },
    "I:SG-DATA-INTERMEDIARIES": {
        "source_id": "I:SG-DATA-INTERMEDIARIES",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Guide to Managing Data Intermediaries",
        "publisher": "Personal Data Protection Commission",
        "url": "https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Other-Guides/Guide-to-Managing-Data-Intermediaries--2020.pdf?la=en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Outsourced personal data processing contracts governance service and exit management",
        "limitations": "Primary PDF read. Filename year is not a verified full publication date. Distinguish PDPA duties from recommended operating practices; public agencies use a separate framework."
    },
    "I:SG-EMPLOYMENT-RECORDS": {
        "source_id": "I:SG-EMPLOYMENT-RECORDS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Employment records",
        "publisher": "Ministry of Manpower",
        "url": "https://www.mom.gov.sg/employment-practices/employment-records",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Employment Act employee and salary records and retention requirements",
        "limitations": "Current primary page read and checked against section 95 and S148/2016. No page publication date. Applies only to employees covered by the Act; no payroll vendor licensing claim."
    },
    "I:SG-EXPENSE-GST": {
        "source_id": "I:SG-EXPENSE-GST",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Expenses Incurred by Employee on Behalf of the Company",
        "publisher": "Inland Revenue Authority of Singapore",
        "url": "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/claiming-gst-(input-tax)/common-scenarios---do-i-claim-gst/expenses-incurred-by-employee-on-behalf-of-the-company",
        "publication_date": "2025-06-13",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Evidence for employee expense input tax claims and business versus private separation",
        "limitations": "Page update date. Other input tax conditions apply. Does not establish eligibility for any particular claim or prescribe the buyer's purchase approver."
    },
    "I:SG-ICT-PRACTICES": {
        "source_id": "I:SG-ICT-PRACTICES",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Guide to Data Protection Practices for ICT Systems",
        "publisher": "Personal Data Protection Commission",
        "url": "https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/other-guides/tech-omnibus/guide-to-data-protection-practices-for-ict-systems.pdf",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Data protection design testing and operational assurance practices",
        "limitations": "Primary PDF read. Regulator guidance index lists July 2026 but this retrieved PDF has no verified full revision date. Recommendations are not a universal software certification requirement."
    },
    "I:SG-INSURANCE": {
        "source_id": "I:SG-INSURANCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Sectoral legislation with ownership and control provisions",
        "publisher": "Office of Significant Investments Review",
        "url": "https://www.osir.gov.sg/resources/other-legislation/sectoral-legislation/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Act 1966 and MAS as responsible agency.",
        "limitations": "No reliable full publication date on the retrieved page. Used to identify regulator and legal instrument, not detailed ownership approval conditions."
    },
    "I:SG-INSURANCE-TYPES": {
        "source_id": "I:SG-INSURANCE-TYPES",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Types of Insurance Entities",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/regulation/Insurance/Types-of-Insurers-in-Singapore",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Different licence registration and authorisation routes for insurers and intermediaries",
        "limitations": "Live primary page read. No page publication date supplied. Entity and activity must be established before choosing a route."
    },
    "I:SG-LENDING": {
        "source_id": "I:SG-LENDING",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "List of licensed moneylenders in Singapore",
        "publisher": "Ministry of Law Registry of Moneylenders",
        "url": "https://rom.mlaw.gov.sg/information-for-borrowers/list-of-licensed-moneylenders-in-singapore/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Licensed moneylenders: physical identity verification and restrictions on fully online loans.",
        "limitations": "No reliable full publication date on the retrieved page. This rule is for licensed moneylenders, not every bank or financial institution. No entity names copied."
    },
    "I:SG-NONBANK-OUTSOURCE": {
        "source_id": "I:SG-NONBANK-OUTSOURCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Guidelines on Outsourcing Financial Institutions other than Banks",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/bd/guidelines-on-outsourcing/guidelines-on-outsourcing--financial-institutions-other-than-banks-updated.pdf",
        "publication_date": "2025-01-24",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Board and senior management oversight risk review due diligence confidentiality audit and exit planning",
        "limitations": "Supervisory guidelines, not a new vendor licence. Apply to the financial institutions in scope, not every Singapore moneylender or corporate expense buyer."
    },
    "I:SG-OUTSOURCE": {
        "source_id": "I:SG-OUTSOURCE",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Third party risk management",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/regulation/third-party-risk-management",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "MAS Notice 658 and separate bank and nonbank outsourcing guidance.",
        "limitations": "No reliable full publication date on the retrieved page. Index last updated 6 March 2026. Distinguish a notice from guidelines and from a consultation; no universal vendor licence inferred."
    },
    "I:SG-PAYMENTS": {
        "source_id": "I:SG-PAYMENTS",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Payments regulation",
        "publisher": "Monetary Authority of Singapore",
        "url": "https://www.mas.gov.sg/regulation/payments",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Payment Services Act 2019 activity based licensing and exemptions.",
        "limitations": "No reliable full publication date on the retrieved page. Does not establish that all payment software suppliers provide a regulated service."
    },
    "I:SG-PDPA": {
        "source_id": "I:SG-PDPA",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Data protection obligations under the Personal Data Protection Act",
        "publisher": "Personal Data Protection Commission",
        "url": "https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Resource-for-Organisation/Data-Protection-Obligations-under-the-PDPA.ashx?la=en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Protection, retention and comparable protection for overseas transfers.",
        "limitations": "No reliable full publication date on the retrieved page. Document states May 2021. Used only for these stable obligations, not its uncommenced data portability item. Check exceptions and current regulations."
    },
    "I:SG-SMS-REGISTRY": {
        "source_id": "I:SG-SMS-REGISTRY",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Overview of SMS Sender ID Registry",
        "publisher": "Singapore Network Information Centre",
        "url": "https://www.sgnic.sg/smsregistry/overview",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Sender ID registration organisation account administration and participating aggregators",
        "limitations": "Current primary registry operator page read; no full publication date. Scope is SMS Sender IDs used for Singapore mobile users. No price, software recommendation or claim that registration substitutes for messaging consent."
    },
    "I:SG-TELECOM": {
        "source_id": "I:SG-TELECOM",
        "region_id": "southeast-asia",
        "jurisdiction": "SG",
        "title": "Services Based Operations licence",
        "publisher": "Infocomm Media Development Authority",
        "url": "https://www.imda.gov.sg/regulations-and-licensing-listing/services-based-operations--sbo--licence",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "SBO authorisation for services based telecommunications operations.",
        "limitations": "No reliable full publication date on the retrieved page. Primary indexed page extract read; live open returned a script challenge. No specific licence conditions asserted."
    },
    "J:AT-BANK-LICENCE": {
        "source_id": "J:AT-BANK-LICENCE",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Licensing and notification",
        "publisher": "Financial Market Authority Austria",
        "url": "https://www.fma.gv.at/en/banks/licensing-notification/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "BWG banking activity authorisation and distinction between CRR and non CRR routes",
        "limitations": "Applies to regulated banking transactions, not all lending software."
    },
    "J:AT-BCS": {
        "source_id": "J:AT-BCS",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Bundesamt für Cybersicherheit",
        "publisher": "Bundesministerium für Inneres",
        "url": "https://www.bmi.gv.at/newsa10b.html?id=46424559634e697077716f3d",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Federal Office for Cybersecurity starts 1 October 2026 as central contact point and supervisory authority under NISG 2026",
        "limitations": "Publication date not shown."
    },
    "J:AT-INSURANCE": {
        "source_id": "J:AT-INSURANCE",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Licence: insurance",
        "publisher": "Financial Market Authority Austria",
        "url": "https://www.fma.gv.at/en/insurance/licence/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Versicherungsaufsichtsgesetz 2016 insurer licensing",
        "limitations": "No publication date shown. Check domestic, EEA passport or third country branch route."
    },
    "J:AT-NISG": {
        "source_id": "J:AT-NISG",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "NIS-2",
        "publisher": "Unternehmensserviceportal (Federal Ministry of Finance)",
        "url": "https://www.usp.gv.at/aktuelles/newsliste/NIS-2.html",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "NISG 2026, BGBl. I Nr. 94/2025, in force 1 October 2026; registration by 1 January 2027 via NIS2 Services",
        "limitations": "Publication date not shown. RIS legal text returned 503 on 2026-11-05."
    },
    "J:AT-PAYMENTS": {
        "source_id": "J:AT-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Licencing and Registration of Payment Services",
        "publisher": "Financial Market Authority Austria",
        "url": "https://www.fma.gv.at/en/financial-service-providers/payment-institutions/licencing-and-registration-of-payment-services/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "ZaDiG 2018 licensing and account information registration",
        "limitations": "No publication date shown. Check actual payment activity and exemptions."
    },
    "J:AT-TELECOM": {
        "source_id": "J:AT-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "General Authorization",
        "publisher": "RTR",
        "url": "https://www.rtr.at/TKP/was_wir_tun/telekommunikation/anbieterservice/allgemeingenehmigung/Allgemeingenehmigung.en.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Section 6 Telekommunikationsgesetz 2021 notification of public networks or communications services",
        "limitations": "Publication date not shown. Establish the actual public network or service before assigning notification."
    },
    "J:AT-WEALTH": {
        "source_id": "J:AT-WEALTH",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Licences: Investment service providers",
        "publisher": "Financial Market Authority Austria",
        "url": "https://www.fma.gv.at/en/financial-service-providers/investment-service-providers/licences/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "WAG 2018 Article 3 investment licensing and official correspondence language",
        "limitations": "No publication date shown. General application information is under revision; current page still states licence route."
    },
    "J:AT-ZADIG-BILL": {
        "source_id": "J:AT-ZADIG-BILL",
        "region_id": "western-europe",
        "jurisdiction": "AT",
        "title": "Regierungsvorlage Zahlungsdienstegesetz 2018 (11 der Beilagen XXVI. GP)",
        "publisher": "Parlament Österreich",
        "url": "https://parlament.gv.at/PAKT/VHG/XXVI/I/I_00011/fnameorig_679293.html",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Section 7(1) FMA concession for commercial payment services; section 10(2) consult the OeNB",
        "limitations": "Government bill text; FMA pages returned 403 and RIS returned 503 on 2026-11-05. Check the enacted consolidated text."
    },
    "J:BE-AUTH": {
        "source_id": "J:BE-AUTH",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Information on authorisations",
        "publisher": "National Bank of Belgium",
        "url": "https://www.nbb.be/en/financial-oversight/general/authorisation-information",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "NBB authorisation categories for banking insurance payment and stockbroking",
        "limitations": "No publication date shown. Does not give NBB every FSMA conduct or investment adviser function."
    },
    "J:BE-CREDIT": {
        "source_id": "J:BE-CREDIT",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Credit provider",
        "publisher": "Financial Services and Markets Authority",
        "url": "https://www.fsma.be/en/credit-provider",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FSMA access supervision of consumer and mortgage credit providers",
        "limitations": "Consumer and mortgage credit scope; not a universal corporate lending permission."
    },
    "J:BE-NBB-PI-GUIDE": {
        "source_id": "J:BE-NBB-PI-GUIDE",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Application Guide for Belgian payment institutions and institutions for electronic money",
        "publisher": "National Bank of Belgium",
        "url": "https://www.nbb.be/doc/cp/eng/2018/application_guide_payment_institutions.pdf",
        "publication_date": "2019-01-08",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "NBB as national competent authority for payment services and electronic money; authorisation and registration routes",
        "limitations": "Date from document metadata; a 2022 version exists. Check the current guide."
    },
    "J:BE-NIS2": {
        "source_id": "J:BE-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Wet tot vaststelling van een kader voor de cyberbeveiliging van netwerk- en informatiesystemen van algemeen belang voor de openbare veiligheid",
        "publisher": "Belgisch Staatsblad",
        "url": "https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-10-01&dt=Wet&htit=cyberbeveiliging&choix1=en&choix2=en&fr=f&nl=n&du=d&trier=afkondiging&lg_txt=n&pd_search=2024-05-17&s_editie=&numac_search=2024202344&caller=list&2024202344=0&view_numac=2024202344fx2024202344n",
        "publication_date": "2024-05-17",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Law of 26 April 2024 (NIS2 law); Article 98 entry into force 18 October 2024",
        "limitations": "Date is the Staatsblad publication. The national authority designation was not read; CCB pages returned 403."
    },
    "J:BE-PAYMENTS": {
        "source_id": "J:BE-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Act of 11 March 2018 on payment institutions and electronic money institutions",
        "publisher": "National Bank of Belgium",
        "url": "https://www.nbb.be/en/financial-supervision-and-resolution/cross-cutting-and-international-aspects/news-and/act-11-march",
        "publication_date": "2018-03-26",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Belgian payment and electronic money licensing statute",
        "limitations": "Act date is 11 March; publication date is 26 March. Do not conflate them."
    },
    "J:BE-TELECOM": {
        "source_id": "J:BE-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Notifying the BIPT",
        "publisher": "Belgian Institute for Postal Services and Telecommunications",
        "url": "https://www.bipt.be/sectors/telecommunications/being-an-operator-in-belgium/notifying-the-bipt",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Electronic Communications Act of 13 June 2005 and notification exception",
        "limitations": "Publication date not shown. Number independent interpersonal communications are excluded from this notification; other duties may remain."
    },
    "J:BE-WEALTH": {
        "source_id": "J:BE-WEALTH",
        "region_id": "western-europe",
        "jurisdiction": "BE",
        "title": "Portfolio management and investment advice company",
        "publisher": "Financial Services and Markets Authority Belgium",
        "url": "https://www.fsma.be/en/portfolio-management-and-investment-advice-company",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FSMA supervisory category and investment firm rules",
        "limitations": "Selected English guidance only; no legal detail borrowed from outdated 2013 consolidated law."
    },
    "J:CH-AI": {
        "source_id": "J:CH-AI",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "AI and data protection",
        "publisher": "FDPIC",
        "url": "https://www.edoeb.admin.ch/en/ai-and-data-protection",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FADP AI transparency and DPIA",
        "limitations": "Swiss law, not EU AI Act."
    },
    "J:CH-BANK": {
        "source_id": "J:CH-BANK",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Authorisation requirements for banks",
        "publisher": "FINMA",
        "url": "https://www.finma.ch/en/authorisation/banks-and-securities-firms/getting-licensed/banks/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Banking Act Article 1a and prudential licensing",
        "limitations": "No publication date shown. Actual deposit or refinancing activity determines scope; no numerical threshold is reproduced."
    },
    "J:CH-CYBER": {
        "source_id": "J:CH-CYBER",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Legal basis for the reporting obligation",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.bacs.admin.ch/en/legal-basis-for-the-reporting-obligation",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Information Security Act and Cybersecurity Ordinance critical infrastructure incident reporting scope",
        "limitations": "Publication date not shown. Entity, incident and ordinance exemptions must be checked; not every Swiss company is covered."
    },
    "J:CH-DPIA": {
        "source_id": "J:CH-DPIA",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Data protection impact assessment",
        "publisher": "FDPIC",
        "url": "https://www.edoeb.admin.ch/en/data-protection-impact-assessment",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FADP Articles 22 and 23",
        "limitations": "Potential high risk threshold, not every software project."
    },
    "J:CH-EMERGENCY": {
        "source_id": "J:CH-EMERGENCY",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Emergency call requirement SR 784.101.113/1.3",
        "publisher": "Federal Office of Communications",
        "url": "https://www.bakom.admin.ch/en/sr-78410111313-emergency-call-requirement",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Public telephone service emergency routing and caller location",
        "limitations": "Edition and routing table must be checked for the deployment date. Page publication date not established."
    },
    "J:CH-FADP": {
        "source_id": "J:CH-FADP",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Outsourcing of data processing",
        "publisher": "Federal Data Protection and Information Commissioner",
        "url": "https://www.edoeb.admin.ch/en/outsourcing-of-data-processing",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Article 9 FADP processor controls, confidentiality and consent for further outsourcing",
        "limitations": "Publication date not shown. Swiss law; cross border disclosure requires a separate assessment."
    },
    "J:CH-FINMA": {
        "source_id": "J:CH-FINMA",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Authorisation to operate in the financial market",
        "publisher": "FINMA",
        "url": "https://www.finma.ch/en/authorisation/authorisation-overview/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Different authorisation routes for banking, insurance, securities and asset management",
        "limitations": "Publication date not shown. Activity specific permits, registration or self regulatory organisation routes; no blanket fintech licence."
    },
    "J:CH-FINTECH-LICENCE": {
        "source_id": "J:CH-FINTECH-LICENCE",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "FinTech licence",
        "publisher": "FINMA",
        "url": "https://www.finma.ch/en/authorisation/fintech/fintech-bewilligung/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Banking Act Article 1b licence boundaries",
        "limitations": "No publication date shown. Does not establish that every payment software provider needs a licence."
    },
    "J:CH-ICT-MIN": {
        "source_id": "J:CH-ICT-MIN",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Minimum standard for improving ICT resilience (2023)",
        "publisher": "Federal Office for Cybersecurity (BACS)",
        "url": "https://www.bacs.admin.ch/dam/en/sd-web/dJRSfIeFXoTP/ikt-minimalstandard-2023-en.pdf",
        "publication_date": "2023-05-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Tasks under identify, protect, detect, respond and restore: access permissions, training, data in transit, baseline configuration, monitoring, vulnerability scans, supply chain contracts",
        "limitations": "Version May 2023. Month only; first of month used."
    },
    "J:CH-ICT-MIN-STATUS": {
        "source_id": "J:CH-ICT-MIN-STATUS",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "IKT-Minimalstandards",
        "publisher": "Federal Office for Cybersecurity (BACS)",
        "url": "https://www.bacs.admin.ch/de/ikt-minimalstandards",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Mandatory for electricity since 1 July 2024 and gas since 1 July 2025; recommended for other critical infrastructure; BACS responsible since March 2024",
        "limitations": "Publication date not shown."
    },
    "J:CH-INSURANCE": {
        "source_id": "J:CH-INSURANCE",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Licensing in the insurance sector",
        "publisher": "FINMA",
        "url": "https://www.finma.ch/en/authorisation/insurers/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance Supervision Act licensing and business plan approvals",
        "limitations": "No publication date shown. Insurers, not ordinary insurance technology suppliers."
    },
    "J:CH-OUTSOURCING": {
        "source_id": "J:CH-OUTSOURCING",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "FINMA Circular 2018/3 Outsourcing",
        "publisher": "Swiss Financial Market Supervisory Authority",
        "url": "https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/rundschreiben/finma-rs-2018-03-01012021_de.pdf",
        "publication_date": "2020-11-04",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Outsourcing scope retained responsibility security audit rights and insurance business plan changes",
        "limitations": "Current circular index lists November 2020 amendment. The URL suffix is de but the retrieved document is English. Does not cover every portfolio manager or FinTech licence holder."
    },
    "J:CH-PORTFOLIO": {
        "source_id": "J:CH-PORTFOLIO",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Portfolio managers and trustees",
        "publisher": "FINMA",
        "url": "https://www.finma.ch/en/authorisation/portfolio-managers-and-trustees/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FinIA authorisation and ongoing supervisory organisation responsibilities",
        "limitations": "No publication date shown. Group supervision exceptions apply."
    },
    "J:CH-PRIVACY-DESIGN": {
        "source_id": "J:CH-PRIVACY-DESIGN",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Federal Act on Data Protection",
        "publisher": "Fedlex",
        "url": "https://www.fedlex.admin.ch/eli/cc/2022/491/en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 7 design and default",
        "limitations": "English informational translation; actual processing scope applies."
    },
    "J:CH-ROAD": {
        "source_id": "J:CH-ROAD",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Ordonnance sur les chauffeurs OTR 1",
        "publisher": "Federal Roads Office",
        "url": "https://www.astra.admin.ch/fr/ordonnance-sur-les-chauffeurs-otr-1",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Professional driver tachograph scope and cantonal enforcement",
        "limitations": "Check vehicle route and exemptions."
    },
    "J:CH-TELECOM": {
        "source_id": "J:CH-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "CH",
        "title": "Registration and publication as a TSP",
        "publisher": "Federal Office of Communications",
        "url": "https://www.bakom.admin.ch/en/registration-and-publication-as-a-tsp",
        "publication_date": "2024-06-04",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Telecommunications Act registration tied to specified spectrum and national addressing resources",
        "limitations": "Do not confuse Swiss OFCOM with UK Ofcom. Registration scope does not exhaust surveillance or other obligations."
    },
    "J:DE-FINTECH": {
        "source_id": "J:DE-FINTECH",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "FinTech technology enabled financial innovation",
        "publisher": "Deutsche Bundesbank",
        "url": "https://www.bundesbank.de/en/tasks/financial-supervision/individual-aspects/fintech-622840",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Activity based scope under Banking Act, Investment Institutions Act and Payment Services Oversight Act",
        "limitations": "Publication date not shown. Fintech is not a separate legal category and not all fintech is regulated."
    },
    "J:DE-INSURANCE": {
        "source_id": "J:DE-INSURANCE",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "Unterliegen Insurtechs einer Aufsichtspflicht?",
        "publisher": "BaFin",
        "url": "https://bafin.de/SharedDocs/FAQs/DE/Fintech/Geschaeftsmodelle/Insurtechs/FAQ_Allgemein/4.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Insurance business authorisation under Versicherungsaufsichtsgesetz",
        "limitations": "Publication date not shown. German primary text. Does not make every insurance technology vendor an insurer."
    },
    "J:DE-NIS2": {
        "source_id": "J:DE-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "Cybersicherheitsrecht: NIS-2-Umsetzungsgesetz ab morgen in Kraft",
        "publisher": "Bundesamt für Sicherheit in der Informationstechnik",
        "url": "https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/251205_NIS-2-Umsetzungsgesetz_in_Kraft.html",
        "publication_date": "2025-12-05",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "NIS2 implementation act in force from 6 December 2025; BSI supervision of about 29 500 entities",
        "limitations": "Press release; BGBl. reference taken from its link to recht.bund.de."
    },
    "J:DE-PAYMENTS": {
        "source_id": "J:DE-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "Payment institutions and electronic money institutions",
        "publisher": "Deutsche Bundesbank",
        "url": "https://www.bundesbank.de/en/tasks/financial-supervision/individual-aspects/payment-institutions-and-e-money-institutions-622962",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "BaFin authorisation under ZAG for covered payment and electronic money institutions",
        "limitations": "Publication date not shown. Exclusions and actual service model must be checked."
    },
    "J:DE-TKG": {
        "source_id": "J:DE-TKG",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "Meldepflicht",
        "publisher": "Bundesnetzagentur",
        "url": "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Unternehmenspflichten/Meldepflicht/start.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Section 5 Telekommunikationsgesetz notification and exclusion for number independent interpersonal services",
        "limitations": "Publication date not shown. German version supplies the exclusion omitted in the shorter English page."
    },
    "J:DE-WEALTH": {
        "source_id": "J:DE-WEALTH",
        "region_id": "western-europe",
        "jurisdiction": "DE",
        "title": "Investment institutions and financial services institutions",
        "publisher": "Deutsche Bundesbank",
        "url": "https://www.bundesbank.de/en/tasks/financial-supervision/individual-aspects/investment-institutions-and-financial-services-institutions",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "WpIG investment services versus KWG financial services",
        "limitations": "No publication date shown. Current article distinguishes regimes unlike older financial services summary."
    },
    "J:ES-AEPD": {
        "source_id": "J:ES-AEPD",
        "region_id": "western-europe",
        "jurisdiction": "ES",
        "title": "Spanish Agency for Data Protection",
        "publisher": "Agencia Española de Protección de Datos",
        "url": "https://www.aepd.es/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "National data protection authority; references the LOPDGDD",
        "limitations": "Publication date not shown. Home page read; detailed national rules need the law text."
    },
    "J:ES-CNMC": {
        "source_id": "J:ES-CNMC",
        "region_id": "western-europe",
        "jurisdiction": "ES",
        "title": "CNMC",
        "publisher": "Comisión Nacional de los Mercados y la Competencia",
        "url": "https://www.cnmc.es/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Telecommunications listed among regulated sectors",
        "limitations": "Publication date not shown. Specific legal powers not described on the page."
    },
    "J:ES-NIS2-CORTES": {
        "source_id": "J:ES-NIS2-CORTES",
        "region_id": "western-europe",
        "jurisdiction": "ES",
        "title": "Diario de Sesiones, Comisión Mixta de Seguridad Nacional, núm. 135",
        "publisher": "Cortes Generales",
        "url": "https://www.congreso.es/public_oficiales/L15/CORT/DS/CM/DSCG-15-CM-135.PDF",
        "publication_date": "2025-12-15",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "States the NIS2 transposition was only an anteproyecto approved on 14 January 2025",
        "limitations": "Latest official record found; Interior ministry and DSN pages returned 403 or refused connection. No BOE publication found."
    },
    "J:EU-AI": {
        "source_id": "J:EU-AI",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Transparency obligations under Article 50 of the AI Act",
        "publisher": "European Commission",
        "url": "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Provider and deployer roles, transparency duties and limited transition for some existing systems",
        "limitations": "Publication date not shown. Check the exact paragraph and transition; do not treat all AI obligations as applying on one date."
    },
    "J:EU-BANK-LICENCE": {
        "source_id": "J:EU-BANK-LICENCE",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Authorisations",
        "publisher": "European Central Bank",
        "url": "https://www.bankingsupervision.europa.eu/activities/authorisation/html/index.en.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "ECB bank authorisation through national entry points",
        "limitations": "Banking Union credit institution route; other financial entities and national exemptions need separate treatment."
    },
    "J:EU-BANK-SUPERVISORS": {
        "source_id": "J:EU-BANK-SUPERVISORS",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "National supervisors",
        "publisher": "European Central Bank",
        "url": "https://www.bankingsupervision.europa.eu/about/organisation/national-supervisors/html/index.en.html",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Country competent authorities for banking supervision",
        "limitations": "Publication date not shown. Banking supervision only, not a list of every financial sector regulator."
    },
    "J:EU-CRA-REPORT": {
        "source_id": "J:EU-CRA-REPORT",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Cyber Resilience Act reporting obligations",
        "publisher": "European Commission",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 14 manufacturer vulnerability and incident reporting",
        "limitations": "Product scope and exceptions apply; open source stewards have later commencement."
    },
    "J:EU-DORA": {
        "source_id": "J:EU-DORA",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Regulation (EU) 2022/2554 on digital operational resilience for the financial sector",
        "publisher": "European Union",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554",
        "publication_date": "2022-12-27",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 5 24 28 and 30 management responsibility ICT testing third party risk and contracts",
        "limitations": "Read primary legal text in indexed search. Direct ELI view served a JavaScript challenge. Apply only to financial entities and arrangements within scope; not every technology supplier is directly supervised."
    },
    "J:EU-DPIA": {
        "source_id": "J:EU-DPIA",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Be compliant: DPIA",
        "publisher": "EDPB",
        "url": "https://www.edpb.europa.eu/sme/be-compliant/be-compliant_en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "High risk assessment and national lists",
        "limitations": "Risk specific; check local list and exceptions."
    },
    "J:EU-EDPB-MEMBERS": {
        "source_id": "J:EU-EDPB-MEMBERS",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Members",
        "publisher": "European Data Protection Board",
        "url": "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "National data protection authorities of EEA states, including the Office of the Data Protection Ombudsman for Finland",
        "limitations": "Publication date not shown. The Finnish authority's own site returned 403."
    },
    "J:EU-ENISA-TECH": {
        "source_id": "J:EU-ENISA-TECH",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "NIS2 technical implementation guidance version 1.0",
        "publisher": "ENISA",
        "url": "https://www.enisa.europa.eu/sites/default/files/2025-06/ENISA_Technical_implementation_guidance_on_cybersecurity_risk_management_measures_version_1.0.pdf",
        "publication_date": "2025-06-26",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Indicative evidence for risk controls under Implementing Regulation 2024/2690",
        "limitations": "Nonbinding examples. Paraphrased from ENISA under CC BY 4.0; examples are not new legal requirements."
    },
    "J:EU-GDPR": {
        "source_id": "J:EU-GDPR",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Data controller or data processor",
        "publisher": "European Data Protection Board",
        "url": "https://www.edpb.europa.eu/sme/learn-the-basics/data-controller-or-data-processor_en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "GDPR controller and processor roles, written subprocessor approval and contractual protection",
        "limitations": "Publication date not shown. Territorial scope and actual processing role must be established."
    },
    "J:EU-GDPR-LAW": {
        "source_id": "J:EU-GDPR-LAW",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Regulation 2016/679 GDPR",
        "publisher": "European Union",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679",
        "publication_date": "2016-05-04",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 6 and 9 personal data basis and health data special category conditions",
        "limitations": "National law can impose additional conditions on health data. A normal contract basis alone does not displace Article 9."
    },
    "J:EU-INS-PRODUCT": {
        "source_id": "J:EU-INS-PRODUCT",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Delegated Regulation 2017/2358 consolidated 2 August 2022",
        "publisher": "European Union",
        "url": "https://eur-lex.europa.eu/eli/reg_del/2017/2358/2022-08-02/eng",
        "publication_date": "2022-08-02",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 4 6 and 9 manufacturer product approval testing and audit documentation",
        "limitations": "Applies to insurance product manufacturers and relevant distributors, not every insurance technology supplier."
    },
    "J:EU-INSURANCE": {
        "source_id": "J:EU-INSURANCE",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Register of Insurance Undertakings",
        "publisher": "European Insurance and Occupational Pensions Authority",
        "url": "https://register.eiopa.europa.eu/registers/register-of-insurance-undertakings",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "National authority source of insurance undertaking authorisation and register precedence",
        "limitations": "Publication date not shown. Undertakings and intermediaries differ; national registers prevail."
    },
    "J:EU-INVEST": {
        "source_id": "J:EU-INVEST",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Is the firm regulated?",
        "publisher": "European Securities and Markets Authority",
        "url": "https://www.esma.europa.eu/investor-corner/is-the-firm-regulated",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "National investment firm registers and authorised activities",
        "limitations": "Publication date not shown. Check the actual legal entity and service; database inclusion does not replace licence scope review."
    },
    "J:EU-LOAN-GL": {
        "source_id": "J:EU-LOAN-GL",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "EBA Guidelines on loan origination and monitoring",
        "publisher": "European Banking Authority",
        "url": "https://www.eba.europa.eu/sites/default/files/document_library/Publications/Guidelines/2020/Guidelines%20on%20loan%20origination%20and%20monitoring/884283/EBA%20GL%202020%2006%20Final%20Report%20on%20GL%20on%20loan%20origination%20and%20monitoring.pdf",
        "publication_date": "2020-05-29",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Paragraphs 84 85 and 193 to 198 credit data documented assessment delegated decision and disbursement conditions",
        "limitations": "Official indexed final text read; direct PDF fetch 403. Not consultation responses. Check institution and credit product scope."
    },
    "J:EU-MIFID-ORG": {
        "source_id": "J:EU-MIFID-ORG",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Delegated Regulation 2017/565 consolidated 2 August 2022",
        "publisher": "European Union",
        "url": "https://eur-lex.europa.eu/eli/reg_del/2017/565/2022-08-02/eng",
        "publication_date": "2022-08-02",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 21 22 and 54 information security compliance function and suitability",
        "limitations": "Current consolidation confirmed by EUR Lex. Consolidation is informational; official legal acts prevail."
    },
    "J:EU-NIS2": {
        "source_id": "J:EU-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "NIS2 Directive transposition in EU countries",
        "publisher": "European Commission",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/nis-transposition",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "National transposition must be checked for NIS2 implementation",
        "limitations": "Publication date not established. Tracker is a state of play, not a final finding of national legal compliance."
    },
    "J:EU-NIS2-IMPLEMENT": {
        "source_id": "J:EU-NIS2-IMPLEMENT",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Implementing Regulation (EU) 2024/2690",
        "publisher": "European Commission",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2690",
        "publication_date": "2024-10-18",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Risk based testing network protection and authentication for the relevant digital entities",
        "limitations": "Relevant essential or important entities only. National scope identification remains necessary. Does not establish Swiss Monaco or Liechtenstein applicability."
    },
    "J:EU-PRIVACY-DESIGN": {
        "source_id": "J:EU-PRIVACY-DESIGN",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Guidelines 4/2019 Article 25",
        "publisher": "EDPB",
        "url": "https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_201904_dataprotection_by_design_and_by_default_v2.0_en.pdf",
        "publication_date": "2020-10-20",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Controller data protection by design and default duties",
        "limitations": "Article 25 does not directly address every producer or processor."
    },
    "J:EU-PSD2": {
        "source_id": "J:EU-PSD2",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Register of payment and electronic money institutions under PSD2",
        "publisher": "European Banking Authority",
        "url": "https://eba.europa.eu/risk-and-data-analysis/data/registers/payment-institutions-register",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "National authority authorisation under PSD2 and limitations of EBA register",
        "limitations": "Publication date not shown. Central register has no legal significance; national register controls."
    },
    "J:EU-PSD2-LAW": {
        "source_id": "J:EU-PSD2-LAW",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Directive 2015/2366 Payment Services Directive",
        "publisher": "European Union",
        "url": "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex%3A32015L2366",
        "publication_date": "2015-12-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 66 and 67 payment initiation and account information data restrictions",
        "limitations": "Directive applied through national law. Service specific obligations are not rules for every payment software product."
    },
    "J:EU-ROAD": {
        "source_id": "J:EU-ROAD",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Driving time and rest periods",
        "publisher": "European Commission",
        "url": "https://transport.ec.europa.eu/transport-modes/road/social-provisions/driving-time-and-rest-periods_en",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Regulation (EC) No 561/2006 scope, exceptions and national derogations",
        "limitations": "Publication date not shown. Vehicle and route scope plus national derogations matter; no blanket rule for all logistics software."
    },
    "J:EU-TELECOM-NRAS": {
        "source_id": "J:EU-TELECOM-NRAS",
        "region_id": "western-europe",
        "jurisdiction": "EU",
        "title": "Telecommunications national regulatory authorities",
        "publisher": "European Commission",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/telecommunications-national-regulatory-authorities",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "List of national telecom regulators, including ANACOM for Portugal",
        "limitations": "Publication date not shown. ANACOM's own site refused the connection."
    },
    "J:FI-EINVOICE": {
        "source_id": "J:FI-EINVOICE",
        "region_id": "western-europe",
        "jurisdiction": "FI",
        "title": "The Finnish Parliament has approved the act on electronic billing for procurement units and traders",
        "publisher": "Valtiokonttori (State Treasury)",
        "url": "https://www.valtiokonttori.fi/en/uutinen/the-finnish-parliament-has-approved-the-act-on-electronic-billing-for-procurement-units-and-traders-laki-hankintayksikoiden-ja-elinkeinonharjoittajien-sahkoisesta-laskutuksesta/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Act in force 1 April 2019; from 1 April 2020 contracting entities and traders have a statutory right to receive invoices in the specified electronic form",
        "limitations": "Publication date not shown. Finlex text did not load."
    },
    "J:FI-EINVOICE-GUIDE": {
        "source_id": "J:FI-EINVOICE-GUIDE",
        "region_id": "western-europe",
        "jurisdiction": "FI",
        "title": "Verkkolaskuopas kuntien taloushallinnosta vastaaville",
        "publisher": "Valtiokonttori (State Treasury)",
        "url": "https://cdn.valtiokonttori.fi/wordpress/sites/10/2022/07/FIN-Kuntien-verkkolaskutus-opas-1.0-130722.pdf",
        "publication_date": "2022-07-13",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Act applies between a contracting entity and a trader with turnover above 10 000 euro; e-invoice on request",
        "limitations": "Guide version 1.0; date from file name."
    },
    "J:FI-FINFSA": {
        "source_id": "J:FI-FINFSA",
        "region_id": "western-europe",
        "jurisdiction": "FI",
        "title": "Finnish Financial Supervisory Authority",
        "publisher": "Finanssivalvonta",
        "url": "https://www.finanssivalvonta.fi/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Supervision of credit, insurance and pension institutions and other supervised entities; sections for payment service providers and investment service providers",
        "limitations": "Publication date not shown. Home page only."
    },
    "J:FI-NIS2": {
        "source_id": "J:FI-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "FI",
        "title": "Cybersecurity Act passed by Parliament, obligations under the NIS 2 Directive enter into force 8 April 2025",
        "publisher": "Finnish Transport and Communications Agency",
        "url": "https://www.traficom.fi/en/news/cybersecurity-act-passed-parliament-obligations-under-nis-2-directive-enter-force-8-april-2025",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Cybersecurity Act 124/2025 obligations from 8 April 2025; sector authorities; Traficom sectors",
        "limitations": "Publication date not shown."
    },
    "J:FI-TRAFICOM": {
        "source_id": "J:FI-TRAFICOM",
        "region_id": "western-europe",
        "jurisdiction": "FI",
        "title": "Traficom",
        "publisher": "Finnish Transport and Communications Agency",
        "url": "https://www.traficom.fi/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Licensing, registration and supervision; telecommunications section covering networks and radio licences",
        "limitations": "Publication date not shown. Home page does not describe operator obligations."
    },
    "J:FR-AMF-AUTH": {
        "source_id": "J:FR-AMF-AUTH",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Authorise",
        "publisher": "Autorite des marches financiers",
        "url": "https://www.amf-france.org/en/amf/amf-regulation/authorise",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Portfolio management company authorisation and separate ISP programme approval",
        "limitations": "No publication date captured. Different professional categories use different routes."
    },
    "J:FR-AUTH": {
        "source_id": "J:FR-AUTH",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Authorising undertakings",
        "publisher": "Autorité de contrôle prudentiel et de résolution",
        "url": "https://acpr.banque-france.fr/en/nos-missions/authorising-undertakings",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Banking and insurance permissions, ACPR assessment and ECB credit institution decision",
        "limitations": "Publication date not shown. Different routes by regulated activity; not all French finance is supervised solely by ACPR."
    },
    "J:FR-CREDIT": {
        "source_id": "J:FR-CREDIT",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Societe de financement",
        "publisher": "Autorite de controle prudentiel et de resolution",
        "url": "https://acpr.banque-france.fr/fr/professionnels/lacpr-vous-accompagne/banque/creer-ma-societe/mes-procedures/societe-de-financement",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Habitual own account credit authorisation under Code monetaire et financier",
        "limitations": "Financing company route; separate payment electronic money and investment permissions."
    },
    "J:FR-EINVOICE-TIMING": {
        "source_id": "J:FR-EINVOICE-TIMING",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Electronic invoicing implementation timetable",
        "publisher": "Direction generale des Finances publiques",
        "url": "https://www.impots.gouv.fr/professionnel/questions/partir-de-quand-suis-je-concerne-par-la-reforme-de-la-facturation",
        "publication_date": "2026-01-16",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Receiving and issuing obligations by enterprise size",
        "limitations": "Updated 16 January 2026. Apply only to transactions and businesses within the French reform."
    },
    "J:FR-NIS2-ANSSI": {
        "source_id": "J:FR-NIS2-ANSSI",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Avancement de la transposition de la directive NIS 2",
        "publisher": "Agence nationale de la sécurité des systèmes d'information",
        "url": "https://aide.monespacenis2.cyber.gouv.fr/fr/article/avancement-de-la-transposition-de-la-directive-nis-2-1b3j1da/",
        "publication_date": "2025-09-19",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "NIS2 applies in France once the law, decrees and orders are promulgated; Senate adoption March 2025",
        "limitations": "Page last updated 19 September 2025."
    },
    "J:FR-NIS2-BILL": {
        "source_id": "J:FR-NIS2-BILL",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Amendement n° 350, Résilience des infrastructures critiques et renforcement de la cybersécurité (n° 1779)",
        "publisher": "Assemblée nationale",
        "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1779/AN/350.pdf",
        "publication_date": "2026-10-03",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Bill 1779 still under examination on 3 October 2026; law number and date not yet assigned",
        "limitations": "Latest official record found; Légifrance not searched by query."
    },
    "J:FR-PAYMENTS": {
        "source_id": "J:FR-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Etablissement de paiement et prestataire de service information sur les comptes",
        "publisher": "Autorite de controle prudentiel et de resolution",
        "url": "https://acpr.banque-france.fr/en/node/26808",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Code monetaire et financier payment authorisation and account information registration",
        "limitations": "No publication date shown. ACPR route and Banque de France security opinion; simplified route limitations retained."
    },
    "J:FR-TELECOM": {
        "source_id": "J:FR-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Questions fréquentes for communications operators",
        "publisher": "Arcep",
        "url": "https://extranet.arcep.fr/communications-electroniques/questions-frequentes",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Ordonnance n° 2021-650 removed prior declaration under CPCE L.33-1; activity still determines operator status",
        "limitations": "Publication date not shown. Removal of this declaration does not remove other operator obligations."
    },
    "J:FR-WEALTH": {
        "source_id": "J:FR-WEALTH",
        "region_id": "western-europe",
        "jurisdiction": "FR",
        "title": "Provide investment services in France",
        "publisher": "Autorite des marches financiers",
        "url": "https://www.amf-france.org/en/professionals/investment-services-providers/my-relations-amf/provide-investment-services",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Investment services ACPR authorisation after AMF programme approval",
        "limitations": "Separate AMF asset management company route must not be conflated."
    },
    "J:GR-EETT": {
        "source_id": "J:GR-EETT",
        "region_id": "western-europe",
        "jurisdiction": "GR",
        "title": "EETT",
        "publisher": "Hellenic Telecommunications and Post Commission",
        "url": "https://www.eett.gr/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Regulates, supervises and monitors electronic communications and postal services; Digital Services Coordinator",
        "limitations": "Publication date not shown. Home page only."
    },
    "J:GR-HDPA": {
        "source_id": "J:GR-HDPA",
        "region_id": "western-europe",
        "jurisdiction": "GR",
        "title": "Hellenic Data Protection Authority",
        "publisher": "Hellenic Data Protection Authority",
        "url": "https://www.dpa.gr/en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Authority mission covering the GDPR and national Laws 4624/2019 and 3471/2006",
        "limitations": "Publication date not shown. Authority page only."
    },
    "J:GR-NIS2": {
        "source_id": "J:GR-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "GR",
        "title": "Οδηγία NIS2",
        "publisher": "Εθνική Αρχή Κυβερνοασφάλειας",
        "url": "https://cyber.gov.gr/odigia-nis2/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Law 5160/2024, Government Gazette A 195, 27 November 2024; National Cybersecurity Authority supervision and CSIRT role",
        "limitations": "Publication date not shown."
    },
    "J:IT-AGCOM": {
        "source_id": "J:IT-AGCOM",
        "region_id": "western-europe",
        "jurisdiction": "IT",
        "title": "AGCOM",
        "publisher": "Autorità per le Garanzie nelle Comunicazioni",
        "url": "https://www.agcom.it/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Regulated sectors include electronic communications, media, online platforms and postal services",
        "limitations": "Publication date not shown. Home page only."
    },
    "J:IT-BDI": {
        "source_id": "J:IT-BDI",
        "region_id": "western-europe",
        "jurisdiction": "IT",
        "title": "Supervision",
        "publisher": "Banca d'Italia",
        "url": "https://www.bancaditalia.it/compiti/vigilanza/index.html?com.dotmarketing.htmlpage.language=1",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Supervision of banks and non bank intermediaries in its registers, within the SSM since November 2014",
        "limitations": "Publication date not shown. The page does not name payment or electronic money institutions."
    },
    "J:IT-EINVOICE": {
        "source_id": "J:IT-EINVOICE",
        "region_id": "western-europe",
        "jurisdiction": "IT",
        "title": "La fattura elettronica e i servizi gratuiti dell'Agenzia delle Entrate (dicembre 2025)",
        "publisher": "Agenzia delle Entrate",
        "url": "https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Mandatory electronic invoices through the Sistema di Interscambio from 1 January 2019 for B2B and B2C between parties resident or established in Italy; invoice sent otherwise treated as not issued",
        "limitations": "Guide dated December 2025; exact day not shown. Exempt categories apply."
    },
    "J:IT-GARANTE": {
        "source_id": "J:IT-GARANTE",
        "region_id": "western-europe",
        "jurisdiction": "IT",
        "title": "Italian Data Protection Authority",
        "publisher": "Garante per la protezione dei dati personali",
        "url": "https://www.garanteprivacy.it/home_en",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Authority role under GDPR Article 51; Personal Data Protection Code Legislative Decree 196/2003 as amended by Legislative Decree 101/2018",
        "limitations": "Publication date not shown. Authority page; check the Code text for specific duties."
    },
    "J:IT-NIS2": {
        "source_id": "J:IT-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "IT",
        "title": "Decreto legislativo 4 settembre 2024, n. 138",
        "publisher": "Normattiva",
        "url": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2024-09-04;138",
        "publication_date": "2024-10-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Transposes NIS2; GU n. 230 of 1 October 2024; in force 16 October 2024; ACN national competent NIS authority (Article 1)",
        "limitations": "Date is the Gazzetta Ufficiale publication. ACN site returned 403."
    },
    "J:LU-CREDIT": {
        "source_id": "J:LU-CREDIT",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Adaptation of FAQ on PFS granting loans to the public",
        "publisher": "Commission de Surveillance du Secteur Financier",
        "url": "https://www.cssf.lu/en/2021/06/adaptation-of-the-faq-on-the-statuses-of-pfs-with-respect-to-the-pfs-status-relating-to-the-granting-of-loans-to-the-public-article-28-4-of-the-law-of-5-april-1993-on-the-financial-sector-lfs/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 28-4 of the Law of 5 April 1993 lending to public professional status",
        "limitations": "Activity based assessment; not authority to collect deposits."
    },
    "J:LU-INS-LAW": {
        "source_id": "J:LU-INS-LAW",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Loi du 7 decembre 2015 sur le secteur des assurances consolidated 3 April 2026",
        "publisher": "Commissariat aux assurances",
        "url": "https://www.caa.lu/uploads/documents/files/Loi_SecteurAssurances_2015-12-07_coord_2026-04-03_ESAP_.pdf",
        "publication_date": "2026-04-03",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Articles 44 and 45 prior CAA authorisation and insurance class scope",
        "limitations": "CAA informational consolidation; authentic Memorial text prevails. Do not reuse the old Ministerial route from the unamended 2015 text."
    },
    "J:LU-NIS2": {
        "source_id": "J:LU-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Entrée en vigueur de la Loi du 5 mai 2026 (NIS 2)",
        "publisher": "Institut Luxembourgeois de Régulation",
        "url": "https://www.ilr.lu/en/actualite/entree-en-vigueur-nis2/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Law of 5 May 2026 in force 10 May 2026; ILR competent authority",
        "limitations": "Publication date not shown. CSSF sector split not read."
    },
    "J:LU-PAYMENTS": {
        "source_id": "J:LU-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Authorisation procedure of a PI or EMI or registration of an AISP",
        "publisher": "Commission de Surveillance du Secteur Financier",
        "url": "https://www.cssf.lu/en/authorisation-procedure-payment-institution-or-electronic-money-institution-registration-aisp/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Payment Services Law licensing, registration and exclusion notifications",
        "limitations": "No publication date shown. Use actual activity; limited network exclusions can still require notification."
    },
    "J:LU-TELECOM": {
        "source_id": "J:LU-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Notification et autorisation",
        "publisher": "Institut Luxembourgeois de Régulation",
        "url": "https://www.ilr.lu/secteurs-activites/communications-electroniques/devenir-operateur/notification-et-autorisation/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 15 of Loi du 17 décembre 2021 on network and service notification",
        "limitations": "Publication date not shown. Applies to undertakings subject to general authorisation; service classification matters."
    },
    "J:LU-WEALTH": {
        "source_id": "J:LU-WEALTH",
        "region_id": "western-europe",
        "jurisdiction": "LU",
        "title": "Legal requirements and authorisation procedure for investment firms",
        "publisher": "Commission de Surveillance du Secteur Financier",
        "url": "https://www.cssf.lu/en/legal-requirements-authorisation-procedure-investment-firms/",
        "publication_date": "2026-03-04",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Law of 5 April 1993 Articles 13 to 24-9, governance and CSSF authorisation",
        "limitations": "Updated 2026-03-04. Different requirements apply to particular activities and client asset permissions."
    },
    "J:NL-BANK-PERMISSIONS": {
        "source_id": "J:NL-BANK-PERMISSIONS",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Toetreding banks",
        "publisher": "Autoriteit Financiele Markten",
        "url": "https://www.afm.nl/nl-nl/sector/banken/toetreding",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Bank licence through DNB to ECB and Wft credit permissions without separate AFM licence",
        "limitations": "Applies to banks already holding the relevant licence."
    },
    "J:NL-CBW": {
        "source_id": "J:NL-CBW",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Cyberbeveiligingswet (NIS2)",
        "publisher": "Nationaal Cyber Security Centrum",
        "url": "https://www.ncsc.nl/cyberbeveiligingswet-nis2",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Cyberbeveiligingswet in force since 15 August 2026",
        "limitations": "Publication date not shown. The page does not name the supervisors."
    },
    "J:NL-CREDIT": {
        "source_id": "J:NL-CREDIT",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Licence application and bank market entry",
        "publisher": "Autoriteit Financiele Markten",
        "url": "https://www.afm.nl/nl-nl/sector/themas/verplichtingen-voor-ondernemingen/melden-en-aanvragen/vergunningaanvraag",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "AFM credit provider authorisation conditions and BKR connection",
        "limitations": "Nonbank financial services route. Exemptions and existing bank licence permissions need checking."
    },
    "J:NL-FINANCIAL-AUTH": {
        "source_id": "J:NL-FINANCIAL-AUTH",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Authorisation and supervision",
        "publisher": "Autoriteit Financiele Markten",
        "url": "https://www.afm.nl/en/sector/themas/over-het-toezicht-en-beleid-van-de-afm/authorisation-and-supervision",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "AFM investment firm licence, DNB insurers and payments, ECB banks via DNB",
        "limitations": "No publication date shown. Activity specific route, not universal AFM licensing."
    },
    "J:NL-INSURANCE": {
        "source_id": "J:NL-INSURANCE",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Prohibition on operating as an insurer without authorisation",
        "publisher": "De Nederlandsche Bank",
        "url": "https://www.dnb.nl/en/sector-information/open-book-supervision/open-book-supervision-sectors/insurers/market-access-insurers/prohibition-on-operating-as-an-insurer-without-authorisation/",
        "publication_date": "2017-06-27",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Wft insurer authorisation or exemption",
        "limitations": "Not an insurance intermediary licence."
    },
    "J:NL-PAYMENTS": {
        "source_id": "J:NL-PAYMENTS",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Laws and regulations on market access of payment service providers",
        "publisher": "De Nederlandsche Bank",
        "url": "https://www.dnb.nl/en/sector-information/open-book-supervision/open-book-supervision-sectors/payment-institutions/licensing-requirement-for-payment-service-providers-overview/laws-and-regulations-on-the-market-access-of-payment-service-providers/",
        "publication_date": "2019-02-08",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Wft authorisation, DNB prudential and AFM conduct roles",
        "limitations": "DNB current page identifies PSD2 basis. No claim that all payments software is regulated."
    },
    "J:NL-TELECOM": {
        "source_id": "J:NL-TELECOM",
        "region_id": "western-europe",
        "jurisdiction": "NL",
        "title": "Registratie telecomaanbieders",
        "publisher": "Autoriteit Consument en Markt",
        "url": "https://www.acm.nl/nl/telecom/telefonie-internet-tv-aanbieden/registratie-telecomaanbieders",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Telecommunicatiewet registration and public communications provider criteria",
        "limitations": "Publication date not shown. Dutch primary guidance distinguishes signal transport from content and ordinary hosting."
    },
    "J:NO-DATATILSYNET": {
        "source_id": "J:NO-DATATILSYNET",
        "region_id": "western-europe",
        "jurisdiction": "NO",
        "title": "Regulations",
        "publisher": "Datatilsynet",
        "url": "https://www.datatilsynet.no/en/regulations-and-tools/regulations/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "GDPR incorporated into the EEA Agreement and applicable in Norway from 20 July 2018",
        "limitations": "Publication date not shown. The page does not describe the Norwegian Personal Data Act."
    },
    "J:NO-DSA": {
        "source_id": "J:NO-DSA",
        "region_id": "western-europe",
        "jurisdiction": "NO",
        "title": "Ny digitalsikkerhetslov i Norge",
        "publisher": "Nasjonal sikkerhetsmyndighet",
        "url": "https://nsm.no/aktuelt/ny-digitalsikkerhetslov-i-norge",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Digital Security Act and regulation in force 1 October 2025; implements NIS1; NSM supervises sectors without their own supervisor",
        "limitations": "Publication date not shown."
    },
    "J:NO-EINVOICE": {
        "source_id": "J:NO-EINVOICE",
        "region_id": "western-europe",
        "jurisdiction": "NO",
        "title": "Forskrift om elektronisk faktura i offentlige anskaffelser",
        "publisher": "Lovdata",
        "url": "https://lovdata.no/dokument/SF/forskrift/2019-04-01-444",
        "publication_date": "2019-04-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Approved formats EHF Billing 3.0 and PEPPOL BIS Billing 3.0; contracting authority must require e-invoices and may withhold payment; in force 2 April 2019",
        "limitations": "Applies to procurements started after 2 April 2019."
    },
    "J:NO-FSA": {
        "source_id": "J:NO-FSA",
        "region_id": "western-europe",
        "jurisdiction": "NO",
        "title": "Finanstilsynet",
        "publisher": "Finanstilsynet",
        "url": "https://www.finanstilsynet.no/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Financial Supervisory Authority of Norway",
        "limitations": "Publication date not shown. The page does not list supervised entity types."
    },
    "J:NO-NKOM": {
        "source_id": "J:NO-NKOM",
        "region_id": "western-europe",
        "jurisdiction": "NO",
        "title": "Norwegian Communications Authority",
        "publisher": "Nasjonal kommunikasjonsmyndighet",
        "url": "https://www.nkom.no/english",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Supervisory authority for postal and electronic communication; frequency licences, numbering, registration duty for public network and service providers",
        "limitations": "Publication date not shown. English overview page."
    },
    "J:PT-CNPD": {
        "source_id": "J:PT-CNPD",
        "region_id": "western-europe",
        "jurisdiction": "PT",
        "title": "Comissão Nacional de Proteção de Dados",
        "publisher": "Comissão Nacional de Proteção de Dados",
        "url": "https://www.cnpd.pt/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "National data protection authority; legislation menu lists Lei 58/2019",
        "limitations": "Publication date not shown. The page lists Lei 58/2019 but does not describe it; read the law before citing its content."
    },
    "J:PT-NIS2": {
        "source_id": "J:PT-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "PT",
        "title": "Decreto-Lei n.º 125/2025, de 4 de dezembro",
        "publisher": "Diário da República",
        "url": "https://files.diariodarepublica.pt/1s/2025/12/23400/0000400068.pdf",
        "publication_date": "2025-12-04",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Transposes NIS2; Article 11 entry into force 120 days after publication; CNCS as competent cybersecurity authority",
        "limitations": "CNCS FAQ page failed (connection reset) on 2026-11-05."
    },
    "J:SE-EINVOICE": {
        "source_id": "J:SE-EINVOICE",
        "region_id": "western-europe",
        "jurisdiction": "SE",
        "title": "Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling",
        "publisher": "Sveriges riksdag",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Section 4 supplier duty to send European standard electronic invoices; in force 1 April 2019",
        "limitations": "Applies to invoices from procurements started on or after 1 April 2019; parties may agree another standard. Amended by SFS 2023:212. Issue date not captured."
    },
    "J:SE-FI": {
        "source_id": "J:SE-FI",
        "region_id": "western-europe",
        "jurisdiction": "SE",
        "title": "Finansinspektionen",
        "publisher": "Finansinspektionen",
        "url": "https://www.fi.se/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Swedish Financial Supervisory Authority; supervision areas banking, payments, insurance and markets",
        "limitations": "Publication date not shown. Areas taken from site navigation; no licence rule asserted."
    },
    "J:SE-IMY": {
        "source_id": "J:SE-IMY",
        "region_id": "western-europe",
        "jurisdiction": "SE",
        "title": "Swedish Authority for Privacy Protection",
        "publisher": "Integritetsskyddsmyndigheten",
        "url": "https://www.imy.se/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Name of the Swedish privacy authority",
        "limitations": "Publication date not shown. Home page does not cite the Swedish Data Protection Act; no national rule asserted."
    },
    "J:SE-NIS2": {
        "source_id": "J:SE-NIS2",
        "region_id": "western-europe",
        "jurisdiction": "SE",
        "title": "Cybersäkerhetslag (2025:1506)",
        "publisher": "Sveriges riksdag",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/",
        "publication_date": "2025-12-11",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "In force 15 January 2026; repeals Act 2018:1174; supervisory authorities designated by the government",
        "limitations": "Issue date 11 December 2025."
    },
    "J:SE-PTS": {
        "source_id": "J:SE-PTS",
        "region_id": "western-europe",
        "jurisdiction": "SE",
        "title": "Swedish Post and Telecom Authority",
        "publisher": "Post- och telestyrelsen",
        "url": "https://www.pts.se/en/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Numbering resources and radio licences for electronic communications",
        "limitations": "Publication date not shown. The page does not cover NIS2 or the Swedish Cybersecurity Act."
    },
    "J:UK-CABINET-CYBER": {
        "source_id": "J:UK-CABINET-CYBER",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "PPN 014: Cyber essentials scheme",
        "publisher": "Cabinet Office",
        "url": "https://www.gov.uk/government/publications/ppn-014-cyber-essentials-scheme/ppn-014-cyber-essentials-scheme-html",
        "publication_date": "2025-02-17",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Risk based Cyber Essentials or equivalent evidence for specified public contracts",
        "limitations": "Applies to stated central government and NHS bodies and qualifying contracts, not all UK procurement. No blanket certification requirement."
    },
    "J:UK-CASS15": {
        "source_id": "J:UK-CASS15",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "CASS 15 Payment services and electronic money: relevant funds",
        "publisher": "Financial Conduct Authority",
        "url": "https://handbook.fca.org.uk/handbook/cass15",
        "publication_date": "2026-05-07",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "CASS 15.2.4 safeguarding oversight and 15.8 internal safeguarding reconciliation",
        "limitations": "Rules effective 2026-05-07. Official search text read; direct HTML requires JavaScript. Check safeguarding institution scope and insolvency exceptions."
    },
    "J:UK-COBS9A": {
        "source_id": "J:UK-COBS9A",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "COBS 9A Suitability",
        "publisher": "Financial Conduct Authority",
        "url": "https://handbook.fca.org.uk/handbook/cobs9a",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Suitability information, reliable profiling tools and investment firm responsibility despite automation",
        "limitations": "Current official chapter search text read. Do not assume all execution only services require the same suitability assessment."
    },
    "J:UK-CONC52A": {
        "source_id": "J:UK-CONC52A",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "CONC 5 Responsible lending",
        "publisher": "Financial Conduct Authority",
        "url": "https://handbook.fca.org.uk/handbook/conc5",
        "publication_date": "2018-11-01",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "CONC 5.2A sufficient information, affordability risk and governing body approval of written creditworthiness policies",
        "limitations": "Current official text read through search. Direct HTML requires JavaScript. Consumer credit scope and exceptions apply."
    },
    "J:UK-DPIA": {
        "source_id": "J:UK-DPIA",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "When do we need to do a DPIA",
        "publisher": "ICO",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/when-do-we-need-to-do-a-dpia/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 35 high risk screening",
        "limitations": "No blanket SaaS DPIA requirement."
    },
    "J:UK-DVSA-HOURS": {
        "source_id": "J:UK-DVSA-HOURS",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Drivers' hours and tachographs: responsibilities of vehicle operators",
        "publisher": "Driver and Vehicle Standards Agency",
        "url": "https://www.gov.uk/guidance/drivers-hours-goods-vehicles/5-responsibilities-of-vehicle-operators",
        "publication_date": "2016-02-23",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Operator responsibilities for scheduling, tachograph data and records",
        "limitations": "Updated 2026-07-01. Confirm vehicle, route, exemptions and Great Britain versus Northern Ireland scope before use."
    },
    "J:UK-FCA-CREDIT": {
        "source_id": "J:UK-FCA-CREDIT",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Apply to become a consumer credit lender or hirer",
        "publisher": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/firms/authorisation/consumer-credit-lenders-hirers",
        "publication_date": "2023-11-15",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Consumer credit permissions and evidence of creditworthiness and affordability processes",
        "limitations": "Updated 2024-09-17. Consumer activity scope; do not apply automatically to commercial lending."
    },
    "J:UK-FCA-OUTSOURCE": {
        "source_id": "J:UK-FCA-OUTSOURCE",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Outsourcing and operational resilience",
        "publisher": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/firms/outsourcing-and-operational-resilience",
        "publication_date": "2020-01-09",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FCA SYSC outsourcing scope and continuing accountability of regulated firms",
        "limitations": "Updated 2026-07-14. Future reporting rules from 2027 are not treated as current. Buying standard software is not automatically outsourcing."
    },
    "J:UK-FCA-PAYMENTS": {
        "source_id": "J:UK-FCA-PAYMENTS",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Payment Services Regulations 2017 and Electronic Money Regulations 2011",
        "publisher": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/firms/payment-services-regulations-e-money-regulations",
        "publication_date": "2015-10-21",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Payment and electronic money activities, authorisation or registration and exclusions",
        "limitations": "Updated 2025-12-17. Technical suppliers are not automatically payment institutions."
    },
    "J:UK-FCA-WEALTH": {
        "source_id": "J:UK-FCA-WEALTH",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Authorisation",
        "publisher": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/firms/authorisation",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Separate application categories for consumer investment firms and insurance intermediaries",
        "limitations": "Publication date not established. Directory supports regulator routing, not a complete account of permissions or exemptions."
    },
    "J:UK-GDPR-ART33": {
        "source_id": "J:UK-GDPR-ART33",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "UK GDPR Article 33 Notification of a personal data breach to the Commissioner",
        "publisher": "legislation.gov.uk",
        "url": "https://www.legislation.gov.uk/eur/2016/679/article/33/data.xml",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Notify the Commissioner without undue delay and where feasible within 72 hours",
        "limitations": "Retained UK GDPR text; check later amendments by the Data (Use and Access) Act 2025."
    },
    "J:UK-HMRC-CHECK": {
        "source_id": "J:UK-HMRC-CHECK",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "EIM30275 Checking systems: models",
        "publisher": "HM Revenue and Customs",
        "url": "https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim30275",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Employer checking systems for bespoke and industry wide subsistence rates; benchmark rate exception",
        "limitations": "Publication date not reliably shown. Does not impose the same receipt check on benchmark scale rates after 2019."
    },
    "J:UK-HMRC-EXPENSE": {
        "source_id": "J:UK-HMRC-EXPENSE",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Expenses and benefits for employers: Record keeping",
        "publisher": "HM Revenue and Customs",
        "url": "https://www.gov.uk/employer-reporting-expenses-benefits/record-keeping",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Employer expense and benefit records, evidence and end of tax year reporting",
        "limitations": "Publication date not shown. Scope is employer expense and benefit records, not all company accounting retention rules."
    },
    "J:UK-HMRC-PAYROLL": {
        "source_id": "J:UK-HMRC-PAYROLL",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Running payroll: Reporting to HMRC: FPS",
        "publisher": "HM Revenue and Customs",
        "url": "https://www.gov.uk/running-payroll/reporting-to-hmrc",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Full Payment Submission reporting on or before payday",
        "limitations": "Publication date not shown. PAYE payroll and reporting exceptions must be checked for the employer."
    },
    "J:UK-ICO-AI": {
        "source_id": "J:UK-ICO-AI",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "About this guidance: AI and data protection",
        "publisher": "Information Commissioner's Office",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/about-this-guidance/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "AI processing personal data, risk assessment and distinction between law and good practice",
        "limitations": "No reliable publication date shown. Guidance is under review following the Data (Use and Access) Act; it is not a statutory code."
    },
    "J:UK-ICO-CONTRACT": {
        "source_id": "J:UK-ICO-CONTRACT",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Contracts",
        "publisher": "Information Commissioner's Office",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/contracts/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "UK GDPR controller and processor contracts, subprocessor authorisation, deletion and audits",
        "limitations": "Publication date not reliably shown. Primary source text retrieved in search; direct fetch returned 403. Applies only to controller and processor processing within UK GDPR scope."
    },
    "J:UK-ICO-EMPLOYMENT": {
        "source_id": "J:UK-ICO-EMPLOYMENT",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Collecting and keeping employment records",
        "publisher": "Information Commissioner's Office",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/employment-practices-and-data-protection-keeping-employment-records/collecting-and-keeping-employment-records",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Authorised access, accuracy and recoverability of employment records",
        "limitations": "Publication date not reliably shown. Applicable to personal employment records; no universal HR role or retention period inferred."
    },
    "J:UK-ICO-SPECIAL": {
        "source_id": "J:UK-ICO-SPECIAL",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "What are the rules on special category data",
        "publisher": "Information Commissioner's Office",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-are-the-rules-on-special-category-data/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 6 lawful basis plus Article 9 condition and applicable DPA conditions",
        "limitations": "Publication date not reliably shown. Do not treat all financial data as special category data. Automated decision rules are not asserted here."
    },
    "J:UK-NCSC-APPSEC": {
        "source_id": "J:UK-NCSC-APPSEC",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Cloud principle 7: Secure development",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles/principle-7-secure-development",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Development controls and production separation",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-CLOUD": {
        "source_id": "J:UK-NCSC-CLOUD",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Cloud security principles",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Cloud assurance, separation and auditability",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-EMAIL": {
        "source_id": "J:UK-NCSC-EMAIL",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Phishing attacks: defending your organisation",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/guidance/phishing",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Layered phishing controls and reporting",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-ENDPOINT": {
        "source_id": "J:UK-NCSC-ENDPOINT",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "10 Steps: Architecture and configuration",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/10-steps/architecture-and-configuration",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Endpoint configuration and network containment",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-GDPR-OUTCOMES": {
        "source_id": "J:UK-NCSC-GDPR-OUTCOMES",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "GDPR security outcomes",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/guidance/gdpr-security-outcomes",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Security outcomes developed jointly with the ICO as appropriate measures under GDPR; four aims",
        "limitations": "Publication date not shown. ICO pages returned 403 on 2026-11-05."
    },
    "J:UK-NCSC-IDENTITY": {
        "source_id": "J:UK-NCSC-IDENTITY",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "10 Steps: Identity and access management",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Account lifecycle privilege and authentication",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-MOBILE": {
        "source_id": "J:UK-NCSC-MOBILE",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Application development guidance introduction",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/guidance/application-development-guidance-introduction",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Applications handling OFFICIAL data on mobile devices",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-PENTEST": {
        "source_id": "J:UK-NCSC-PENTEST",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Penetration testing",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/guidance/penetration-testing",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Authorised scope limitations and remediation",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-SOC": {
        "source_id": "J:UK-NCSC-SOC",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "10 Steps: Logging and monitoring",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/10-steps/logging-and-monitoring",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Log protection detection objectives and response",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-TRAINING": {
        "source_id": "J:UK-NCSC-TRAINING",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "10 Steps: Engagement and training",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/10-steps/engagement-and-training",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Role relevant security learning and reporting culture",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-NCSC-VULN": {
        "source_id": "J:UK-NCSC-VULN",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "10 Steps: Vulnerability management",
        "publisher": "National Cyber Security Centre",
        "url": "https://www.ncsc.gov.uk/collection/10-steps/vulnerability-management",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Asset scoped scanning prioritisation and mitigation",
        "limitations": "Voluntary guidance, not a universal procurement mandate. Publication date not reliably established."
    },
    "J:UK-OFCOM-GC": {
        "source_id": "J:UK-OFCOM-GC",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "General Conditions of Entitlement",
        "publisher": "Ofcom",
        "url": "https://www.ofcom.org.uk/phones-and-broadband/accessibility/general-conditions-of-entitlement",
        "publication_date": "2023-08-16",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Communications Act 2003 framework, condition specific scope, voice availability and number porting",
        "limitations": "Updated 2026-04-08. Each condition has its own regulated provider definition; not all software sellers are communications providers."
    },
    "J:UK-PI-APPLY": {
        "source_id": "J:UK-PI-APPLY",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Payment institution applicants",
        "publisher": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/firms/apply-emoney-payment-institution/pi",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Payment institution governance, sensitive payment data procedures and responsible managers",
        "limitations": "Primary text read in current official search result. Application requirements vary by authorised or small institution and services."
    },
    "J:UK-PRA-AUTH": {
        "source_id": "J:UK-PRA-AUTH",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "New firm authorisation",
        "publisher": "Bank of England",
        "url": "https://www.bankofengland.co.uk/prudential-regulation/Authorisations/new-firm-authorisation",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "PRA application route for banks, credit unions, insurers and Lloyd's managing agents",
        "limitations": "Publication date not shown. Not a claim that software providers need a banking or insurance authorisation."
    },
    "J:UK-PRA-SS221": {
        "source_id": "J:UK-PRA-SS221",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "SS2/21 Outsourcing and third party risk management November 2024",
        "publisher": "Prudential Regulation Authority",
        "url": "https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2024/ss221-november-2024-update.pdf",
        "publication_date": "2024-11-15",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Chapters 4, 7 and 10 on accountable senior managers, data classification and tested continuity and exit",
        "limitations": "Current version confirmed on PRA landing page; effective 2024-12-31. March 2026 future version takes effect in March 2027 and is not used."
    },
    "J:UK-PROCESSOR-TERMS": {
        "source_id": "J:UK-PROCESSOR-TERMS",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "What needs to be included in the contract",
        "publisher": "ICO",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Article 28 subcontractors confidentiality assistance and exit",
        "limitations": "Controller processor relationships only."
    },
    "J:UK-PROD42": {
        "source_id": "J:UK-PROD42",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "PROD 4.2 Manufacture of insurance products",
        "publisher": "Financial Conduct Authority",
        "url": "https://handbook.fca.org.uk/handbook/prod4/prod4s2",
        "publication_date": "2026-06-26",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Governing body endorsement, product approval process and audit records",
        "limitations": "Current official chapter as of 2026-11-02. Scope includes manufacturing and relevant lead firm exceptions; not every insurance distributor."
    },
    "J:UK-SOFTWARE-CODE": {
        "source_id": "J:UK-SOFTWARE-CODE",
        "region_id": "uk",
        "jurisdiction": "GB",
        "title": "Software Security Code of Practice",
        "publisher": "DSIT",
        "url": "https://www.gov.uk/government/publications/software-security-code-of-practice/software-security-code-of-practice",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Voluntary secure development and responsible owner",
        "limitations": "Voluntary guidance, updated January 2026."
    },
    "J:US-ADVISERS": {
        "source_id": "J:US-ADVISERS",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Investment Adviser Registration",
        "publisher": "US Securities and Exchange Commission Investor.gov",
        "url": "https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/investment-advisers-0",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "SEC versus state registration and exceptions for investment advisers",
        "limitations": "Publication date not shown. Investment advisers differ from brokers and other financial intermediaries."
    },
    "J:US-AI-RMF": {
        "source_id": "J:US-AI-RMF",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "AI Risk Management Framework",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Voluntary AI risk framework and trustworthiness assessment",
        "limitations": "Webpage publication date not established. Framework release date 2023-01-26. Not a general legal mandate."
    },
    "J:US-BANK-THIRDPARTY": {
        "source_id": "J:US-BANK-THIRDPARTY",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Interagency Guidance on Third Party Relationships: Risk Management",
        "publisher": "Federal Deposit Insurance Corporation",
        "url": "https://www.fdic.gov/news/financial-institution-letters/2023/fil23029.html",
        "publication_date": "2023-06-06",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "OCC, Federal Reserve and FDIC banking guidance on third party relationship lifecycle",
        "limitations": "Supervisory guidance, not a new licence or a universal checklist for every nonbank."
    },
    "J:US-CSF": {
        "source_id": "J:US-CSF",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Frequently Asked Questions about the Cybersecurity Framework",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://www.nist.gov/cyberframework/faqs",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Voluntary use for most organisations and distinction from mandatory government or contract requirements",
        "limitations": "Publication date not shown. NIST is not a regulatory agency; individual obligations need separate evidence."
    },
    "J:US-E911": {
        "source_id": "J:US-E911",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "47 CFR 9.11 E911 Service",
        "publisher": "Electronic Code of Federal Regulations",
        "url": "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-9/subpart-D/section-9.11",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FCC interconnected VoIP emergency calling and location obligations",
        "limitations": "Publication date omitted for continuously updated code; latest amendment shown 2026-01-14. Geographic service conditions and fixed versus nonfixed service matter."
    },
    "J:US-ELD": {
        "source_id": "J:US-ELD",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "General Information about the ELD Rule",
        "publisher": "Federal Motor Carrier Safety Administration",
        "url": "https://www.fmcsa.dot.gov/hours-service/elds/general-information-about-eld-rule",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "49 CFR Part 395 electronic logging applicability, exceptions and records",
        "limitations": "Publication date not shown. Applies to covered US operations, including certain foreign domiciled drivers, not all fleet software."
    },
    "J:US-FEDRAMP": {
        "source_id": "J:US-FEDRAMP",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "FedRAMP",
        "publisher": "FedRAMP",
        "url": "https://www.fedramp.gov/",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "FedRAMP Marketplace is a searchable database of FedRAMP certified cloud services",
        "limitations": "Publication date not shown."
    },
    "J:US-FINCEN": {
        "source_id": "J:US-FINCEN",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Money Services Business Registration",
        "publisher": "Financial Crimes Enforcement Network",
        "url": "https://www.fincen.gov/resources/money-services-business-msb-registration",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Federal MSB registration scope and agent exception under 31 CFR Chapter X",
        "limitations": "Publication date not shown. Federal registration is not a determination of state licensing or banking authority."
    },
    "J:US-FTC-SAFEGUARDS": {
        "source_id": "J:US-FTC-SAFEGUARDS",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "FTC Safeguards Rule: What Your Business Needs to Know",
        "publisher": "Federal Trade Commission",
        "url": "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know",
        "publication_date": "",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "16 CFR 314.4 elements: Qualified Individual, risk assessment, MFA, monitoring, training, service providers, testing, board report, FTC notification",
        "limitations": "Publication date not shown. eCFR text was blocked on 2026-11-05; FTC business guide used."
    },
    "J:US-FTC-SECURITY": {
        "source_id": "J:US-FTC-SECURITY",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Start with Security: A Guide for Business",
        "publisher": "Federal Trade Commission",
        "url": "https://www.ftc.gov/business-guidance/resources/start-security-guide-business",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "FTC business guidance on data inventory, minimisation, protection and disposal",
        "limitations": "Publication date not reliably established. Guidance derived from cases; individual settlement orders do not apply to every business."
    },
    "J:US-FTC-SUPPLIERS": {
        "source_id": "J:US-FTC-SUPPLIERS",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Start with Security",
        "publisher": "FTC",
        "url": "https://www.ftc.gov/business-guidance/resources/start-security-guide-business",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Provider selection security contracts monitoring feature verification",
        "limitations": "Guidance from enforcement cases, not universal certification."
    },
    "J:US-INSURANCE": {
        "source_id": "J:US-INSURANCE",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Understanding the NAIC: Governance and Accountability",
        "publisher": "National Association of Insurance Commissioners",
        "url": "https://content.naic.org/about/understanding-naic-governance-accountability",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "State regulatory authority and the nonbinding nature of NAIC model laws",
        "limitations": "Publication date not shown. NAIC is a regulatory support body, not a licensing regulator. Check state enactments separately."
    },
    "J:US-INTERAGENCY-TPRM": {
        "source_id": "J:US-INTERAGENCY-TPRM",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Interagency Guidance on Third-Party Relationships: Risk Management (SR 23-4 attachment)",
        "publisher": "Board of Governors of the Federal Reserve System",
        "url": "https://www.federalreserve.gov/supervisionreg/srletters/SR2304a1.pdf",
        "publication_date": "2023-06-06",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Board ultimate responsibility, policy approval, approval or delegation of higher risk contracts",
        "limitations": "Guidance imposes no new requirements."
    },
    "J:US-NAIC-668": {
        "source_id": "J:US-NAIC-668",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Insurance Data Security Model Law (MO-668)",
        "publisher": "National Association of Insurance Commissioners",
        "url": "https://content.naic.org/sites/default/files/model-law-668.pdf",
        "publication_date": "2017-10-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Board oversight, third party service provider due diligence, annual certification, 72 hour notice",
        "limitations": "Model law; binding only where a state adopted it. Fourth quarter 2017 edition."
    },
    "J:US-NIST-163": {
        "source_id": "J:US-NIST-163",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-163 Rev. 1 Vetting the Security of Mobile Applications",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/163/r1/final",
        "publication_date": "2019-04-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Mobile application vetting process",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-NIST-177": {
        "source_id": "J:US-NIST-177",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-177 Rev. 1 Trustworthy Email",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/177/r1/final",
        "publication_date": "2019-02-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "SPF, DKIM, DMARC, TLS and S/MIME recommendations",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-NIST-40": {
        "source_id": "J:US-NIST-40",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-40 Rev. 4 Guide to Enterprise Patch Management Planning",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/40/r4/final",
        "publication_date": "2022-04-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Enterprise patch management process",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-NIST-50": {
        "source_id": "J:US-NIST-50",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-50 Rev. 1 Building a Cybersecurity and Privacy Learning Program",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/50/r1/final",
        "publication_date": "2024-09-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Life cycle approach to learning programmes with metrics",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-NIST-61": {
        "source_id": "J:US-NIST-61",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-61 Rev. 3 Incident Response Recommendations and Considerations for Cybersecurity Risk Management",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
        "publication_date": "2025-04-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Incident response as a CSF 2.0 community profile",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-NIST-63B": {
        "source_id": "J:US-NIST-63B",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-63B-4 Digital Identity Guidelines: Authentication and Authenticator Management",
        "publisher": "National Institute of Standards and Technology",
        "url": "https://csrc.nist.gov/pubs/sp/800/63/b/4/final",
        "publication_date": "2025-07-01",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Authentication requirements at three assurance levels; supersedes SP 800-63B",
        "limitations": "Month of publication only; first of month used as the date."
    },
    "J:US-REG-B": {
        "source_id": "J:US-REG-B",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "12 CFR 1002.9 Notifications",
        "publisher": "Consumer Financial Protection Bureau",
        "url": "https://www.consumerfinance.gov/rules-policy/regulations/1002/9/",
        "publication_date": "",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "ECOA Regulation B adverse action notice and specific reasons requirements",
        "limitations": "No standalone publication date shown. Direct rule used instead of relying on an older circular. Business credit and other notification exceptions must be checked."
    },
    "J:US-REGSP": {
        "source_id": "J:US-REGSP",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "SEC Adopts Amendments to Regulation S-P",
        "publisher": "U.S. Securities and Exchange Commission",
        "url": "https://www.sec.gov/newsroom/press-releases/2024-58",
        "publication_date": "2024-05-16",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Incident response program; customer notification within 30 days; covered institutions; compliance periods",
        "limitations": "Press release; service provider oversight not described on the page."
    },
    "J:US-SEC-2067": {
        "source_id": "J:US-SEC-2067",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "Compliance Programs of Investment Companies and Investment Advisers",
        "publisher": "U.S. Securities and Exchange Commission",
        "url": "https://www.sec.gov/rules-regulations/2003/12/compliance-programs-investment-companies-investment-advisers",
        "publication_date": "2003-12-17",
        "accessed_date": "2026-11-05",
        "primary_source": "true",
        "claim_scope": "Rule 206(4)-7: written policies, annual review, chief compliance officer",
        "limitations": "Final rule release; check later amendments."
    },
    "J:US-SECURITY-TEST": {
        "source_id": "J:US-SECURITY-TEST",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-115 Technical Guide to Information Security Testing and Assessment",
        "publisher": "NIST",
        "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf",
        "publication_date": "2008-09-30",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Testing scope findings mitigation and technique limitations",
        "limitations": "Final technical guidance, not a universal statutory requirement or product certification."
    },
    "J:US-SSDF": {
        "source_id": "J:US-SSDF",
        "region_id": "north-america",
        "jurisdiction": "US",
        "title": "NIST SP 800-218 SSDF 1.1",
        "publisher": "NIST",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final",
        "publication_date": "2022-02-03",
        "accessed_date": "2026-11-03",
        "primary_source": "true",
        "claim_scope": "Software lifecycle and vulnerability assurance",
        "limitations": "1.1 remains final; 1.2 is draft. Contract mandate needs separate evidence."
    }
};
exports.REGION_TAXONOMY = {
    "schema_version": "1.0.0",
    "source_repository": "shashwatgtm/icp-intelligence-mcp",
    "source_commit": "01998942dbda8d265f1c951c0b926bc044da9b4c",
    "requested_subtype_count": 48,
    "observed_subtype_count": 57,
    "verticals": [
        {
            "id": "logistics-tech",
            "name": "logistics tech"
        },
        {
            "id": "fintech",
            "name": "fintech"
        },
        {
            "id": "vertical-saas",
            "name": "vertical SaaS"
        },
        {
            "id": "ai-native",
            "name": "AI native"
        },
        {
            "id": "ites",
            "name": "ITeS"
        },
        {
            "id": "telecom",
            "name": "telecom"
        },
        {
            "id": "cybersecurity",
            "name": "cybersecurity"
        },
        {
            "id": "software",
            "name": "software"
        },
        {
            "id": "saas",
            "name": "SaaS"
        }
    ],
    "subtypes": [
        {
            "id": "freight-visibility",
            "vertical_id": "logistics-tech",
            "name": "freight visibility"
        },
        {
            "id": "freight-marketplace",
            "vertical_id": "logistics-tech",
            "name": "freight marketplaces"
        },
        {
            "id": "seller-shipping",
            "vertical_id": "logistics-tech",
            "name": "shipping for online sellers"
        },
        {
            "id": "last-mile",
            "vertical_id": "logistics-tech",
            "name": "last mile delivery"
        },
        {
            "id": "warehousing",
            "vertical_id": "logistics-tech",
            "name": "warehousing and fulfilment"
        },
        {
            "id": "transport-management",
            "vertical_id": "logistics-tech",
            "name": "transport and fleet management"
        },
        {
            "id": "payments-banking",
            "vertical_id": "fintech",
            "name": "payments and banking APIs"
        },
        {
            "id": "core-banking",
            "vertical_id": "fintech",
            "name": "core banking and lending platforms"
        },
        {
            "id": "lending",
            "vertical_id": "fintech",
            "name": "lending and credit data"
        },
        {
            "id": "wealth-investment",
            "vertical_id": "fintech",
            "name": "wealth and investment"
        },
        {
            "id": "spend-expense",
            "vertical_id": "fintech",
            "name": "spend and expense"
        },
        {
            "id": "insurance",
            "vertical_id": "fintech",
            "name": "insurance"
        },
        {
            "id": "customer-service",
            "vertical_id": "saas",
            "name": "customer service software"
        },
        {
            "id": "crm-marketing",
            "vertical_id": "saas",
            "name": "CRM and marketing"
        },
        {
            "id": "collaboration",
            "vertical_id": "saas",
            "name": "collaboration and work management"
        },
        {
            "id": "product-growth",
            "vertical_id": "saas",
            "name": "product analytics and customer success"
        },
        {
            "id": "construction",
            "vertical_id": "vertical-saas",
            "name": "construction management"
        },
        {
            "id": "property-management",
            "vertical_id": "vertical-saas",
            "name": "property management"
        },
        {
            "id": "field-services",
            "vertical_id": "vertical-saas",
            "name": "field and home services"
        },
        {
            "id": "fmcg-retail-execution",
            "vertical_id": "vertical-saas",
            "name": "FMCG retail execution"
        },
        {
            "id": "industry-hr-payroll",
            "vertical_id": "vertical-saas",
            "name": "HR and payroll built for one industry"
        },
        {
            "id": "hotel-lodging",
            "vertical_id": "vertical-saas",
            "name": "hotels and lodging operations"
        },
        {
            "id": "retail-restaurant-ops",
            "vertical_id": "vertical-saas",
            "name": "retail, restaurant and distribution operations"
        },
        {
            "id": "agents-copilots",
            "vertical_id": "ai-native",
            "name": "AI agents and copilots for a business function"
        },
        {
            "id": "voice-language-models",
            "vertical_id": "ai-native",
            "name": "voice and language models"
        },
        {
            "id": "enterprise-search",
            "vertical_id": "ai-native",
            "name": "enterprise search and work assistants"
        },
        {
            "id": "it-services",
            "vertical_id": "ites",
            "name": "IT services and application services"
        },
        {
            "id": "bpo-cx",
            "vertical_id": "ites",
            "name": "BPO and customer experience outsourcing"
        },
        {
            "id": "digital-engineering",
            "vertical_id": "ites",
            "name": "digital engineering and product engineering"
        },
        {
            "id": "data-services",
            "vertical_id": "ites",
            "name": "data and analytics services"
        },
        {
            "id": "operators-connectivity",
            "vertical_id": "telecom",
            "name": "operators and enterprise connectivity"
        },
        {
            "id": "cpaas-messaging",
            "vertical_id": "telecom",
            "name": "CPaaS and messaging"
        },
        {
            "id": "telecom-software",
            "vertical_id": "telecom",
            "name": "software and clearing services sold to operators"
        },
        {
            "id": "business-voice-ucaas",
            "vertical_id": "telecom",
            "name": "business voice and unified communications"
        },
        {
            "id": "developer-platform",
            "vertical_id": "software",
            "name": "developer platforms and DevOps"
        },
        {
            "id": "data-infrastructure",
            "vertical_id": "software",
            "name": "managed data infrastructure"
        },
        {
            "id": "observability",
            "vertical_id": "software",
            "name": "observability and application monitoring"
        },
        {
            "id": "testing",
            "vertical_id": "software",
            "name": "testing and QA tools"
        },
        {
            "id": "dev-tools",
            "vertical_id": "software",
            "name": "containers and developer environments"
        },
        {
            "id": "cloud-security",
            "vertical_id": "cybersecurity",
            "name": "cloud security"
        },
        {
            "id": "identity-security",
            "vertical_id": "cybersecurity",
            "name": "identity and access"
        },
        {
            "id": "email-security",
            "vertical_id": "cybersecurity",
            "name": "email security"
        },
        {
            "id": "awareness-training",
            "vertical_id": "cybersecurity",
            "name": "security awareness and human risk"
        },
        {
            "id": "appsec",
            "vertical_id": "cybersecurity",
            "name": "application and developer security"
        },
        {
            "id": "mobile-appsec",
            "vertical_id": "cybersecurity",
            "name": "mobile application security"
        },
        {
            "id": "soc-services",
            "vertical_id": "cybersecurity",
            "name": "managed detection and SOC services"
        },
        {
            "id": "endpoint-network",
            "vertical_id": "cybersecurity",
            "name": "endpoint and network security"
        },
        {
            "id": "document-ai",
            "vertical_id": "ai-native",
            "name": "document AI and intelligent document processing"
        },
        {
            "id": "ai-video",
            "vertical_id": "ai-native",
            "name": "AI video for training and communications"
        },
        {
            "id": "engineering-talent",
            "vertical_id": "ites",
            "name": "engineering talent and team augmentation"
        },
        {
            "id": "product-management",
            "vertical_id": "saas",
            "name": "product management software"
        },
        {
            "id": "digital-adoption",
            "vertical_id": "saas",
            "name": "digital adoption platforms"
        },
        {
            "id": "pentest",
            "vertical_id": "cybersecurity",
            "name": "penetration testing and offensive security"
        },
        {
            "id": "attack-surface-dast",
            "vertical_id": "cybersecurity",
            "name": "external attack surface and dynamic testing"
        },
        {
            "id": "process-orchestration",
            "vertical_id": "software",
            "name": "process orchestration and workflow engines"
        },
        {
            "id": "open-source-support",
            "vertical_id": "software",
            "name": "open source software support and services"
        },
        {
            "id": "iot-connectivity",
            "vertical_id": "telecom",
            "name": "IoT connectivity"
        }
    ]
};
exports.REGION_GENERATION = {
    "schema_version": "1.0.0",
    "data_sha256": "7a6199096fa395a7eacf1f5fc541eaba91d0c858e3015d7f7c4407628c799f28",
    "missing_regions": [],
    "complete": false,
    "coverage": {
        "india": {
            "verticals": {
                "expected": 9,
                "specific": 9,
                "inherited": 0,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 20,
                "inherited": 37,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        },
        "southeast-asia": {
            "verticals": {
                "expected": 9,
                "specific": 4,
                "inherited": 0,
                "waiting_for_source": 5,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 20,
                "inherited": 37,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        },
        "middle-east": {
            "verticals": {
                "expected": 9,
                "specific": 3,
                "inherited": 0,
                "waiting_for_source": 6,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 20,
                "inherited": 37,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        },
        "uk": {
            "verticals": {
                "expected": 9,
                "specific": 9,
                "inherited": 0,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 18,
                "inherited": 39,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        },
        "western-europe": {
            "verticals": {
                "expected": 9,
                "specific": 9,
                "inherited": 0,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 18,
                "inherited": 39,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        },
        "north-america": {
            "verticals": {
                "expected": 9,
                "specific": 9,
                "inherited": 0,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            },
            "subtypes": {
                "expected": 57,
                "specific": 17,
                "inherited": 40,
                "waiting_for_source": 0,
                "missing": 0,
                "duplicate": 0
            }
        }
    }
};
//# sourceMappingURL=regions.js.map