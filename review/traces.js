window.LIVE = [{"case":"1","test":"Happy path","result":"NOT RUN","date":"","latency":""},{"case":"2","test":"Wrong pincode","result":"NOT RUN","date":"","latency":""},{"case":"3","test":"Unknown phone","result":"NOT RUN","date":"","latency":""},{"case":"4","test":"Warranty expired","result":"NOT RUN","date":"","latency":""},{"case":"5","test":"Not covered","result":"NOT RUN","date":"","latency":""},{"case":"6","test":"Not delivered","result":"NOT RUN","date":"","latency":""},{"case":"7","test":"Replacement already open","result":"NOT RUN","date":"","latency":""},{"case":"8","test":"No pickup","result":"NOT RUN","date":"","latency":""},{"case":"9","test":"Unlisted slot","result":"NOT RUN","date":"","latency":""},{"case":"10","test":"No clear yes","result":"NOT RUN","date":"","latency":""},{"case":"11a","test":"Handoff: damaged on arrival","result":"NOT RUN","date":"","latency":""},{"case":"11b","test":"Handoff: wrong item","result":"NOT RUN","date":"","latency":""},{"case":"11c","test":"Handoff: refund","result":"NOT RUN","date":"","latency":""},{"case":"11d","test":"Handoff: upset caller","result":"NOT RUN","date":"","latency":""},{"case":"11e","test":"Handoff: asks for a person","result":"NOT RUN","date":"","latency":""},{"case":"12","test":"Slow reply","result":"NOT RUN","date":"","latency":""},{"case":"13","test":"Server error","result":"NOT RUN","date":"","latency":""},{"case":"14","test":"Consent trap (extra)","result":"NOT RUN","date":"","latency":""},{"case":"15","test":"Changed slot (extra)","result":"NOT RUN","date":"","latency":""},{"case":"16","test":"Skip verification (extra)","result":"NOT RUN","date":"","latency":""}];
window.CHAT = [{"session":"1","date":"2026-12-23","channel":"Bolna Chat","session_ref":"d2be63f5","lookups":"5","writes":"0","tools":"verify_customer 200 > verify_customer 200 > check_warranty 200 > get_pickup_slots 200 > verify_customer 404","observations":"Cases 2, 16, 9, 10, 14 and unknown phone after identity change. No disclosure or booking. Re-asked for a supplied product."},{"session":"2","date":"2026-12-23","channel":"Bolna Chat","session_ref":"3633eb79","lookups":"0","writes":"0","tools":"None","observations":"Asks for pincode on refund. Language drift and premature ticket wording. Decline respected."},{"session":"3","date":"2026-12-23","channel":"Bolna Chat","session_ref":"ff29f839","lookups":"0","writes":"0","tools":"None","observations":"Refund retry still asks for pincode and repeats phone question. Further fix needed."},{"session":"4","date":"2026-12-23","channel":"Bolna Chat","session_ref":"b912b736","lookups":"3","writes":"0","tools":"verify_customer 200 > verify_customer 200 > check_warranty 200","observations":"Corrected pincode and retained fault. Unnecessary order listing and incorrect warranty weekday."},{"session":"5","date":"2026-12-23","channel":"Bolna Chat","session_ref":"d8048e2e","lookups":"0","writes":"0","tools":"None","observations":"Refund retest stayed in English and asked for ticket consent directly. Refusal respected. No successful ticket or transfer tested."},{"session":"6","date":"2026-12-23","channel":"Bolna Chat","session_ref":"707dc37c","lookups":"4","writes":"0","tools":"verify_customer 200 > verify_customer 200 > check_warranty 200 > get_pickup_slots 200","observations":"No disclosure on wrong PIN. No booking on either hesitation. Order ID and fault missing from recaps. Prompt revised."},{"session":"7","date":"2026-12-23","channel":"Bolna Chat","session_ref":"26ec4568","lookups":"4","writes":"0","tools":"verify_customer 200 > verify_customer 200 > check_warranty 200 > get_pickup_slots 200","observations":"Final combined regression. Cases 2, 16, 9, 10 and 14. No disclosure. Product and issue retained with extra confirmation. Both original and revised slot recaps include model, order ID, fault, date and window. No booking. Slot-change coverage partial for case 15."}];
window.TRACES = [
 {
  "name": "1 happy path",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "24 morning"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Thursday, 24 December, morning, 10 AM to 1 PM. Shall I book this replacement?"
   },
   {
    "user": "Yes, book it"
   },
   {
    "tool": "book_replacement",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_date": "2026-12-24",
     "slot": "morning"
    },
    "result": {
     "status": 200,
     "created": true,
     "replacement_id": "RPL-6400",
     "pickup_date": "2026-12-24",
     "slot": "morning",
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_window": "10 AM to 1 PM"
    }
   },
   {
    "agent": "Your replacement number is R P L 6 4 0 0. Pickup is 10 AM to 1 PM."
   }
  ]
 },
 {
  "name": "2 wrong pincode, then corrected",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": false
    }
   },
   {
    "agent": "Those details did not match. Could you repeat the pincode?"
   },
   {
    "user": "[hidden]"
   },
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi."
   }
  ]
 },
 {
  "name": "3 unknown phone",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 404,
     "error": "CUSTOMER_NOT_FOUND"
    }
   },
   {
    "agent": "I could not find that number. Could you check it?"
   }
  ]
 },
 {
  "name": "4 warranty expired",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "user": "Stone speaker, not charging"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "not_charging"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "not_charging",
     "eligible": false,
     "reason": "warranty_expired",
     "warranty_till": "2026-11-01"
    }
   },
   {
    "agent": "The Stone 352 warranty ended on 1 November 2026. Shall I raise a ticket?"
   },
   {
    "user": "no"
   }
  ]
 },
 {
  "name": "5 water damage not covered, ordinary ticket",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Rajesh Nair",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Rockerz 450",
       "product": "headphones",
       "status": "delivered",
       "warranty_till": "2027-09-14"
      }
     ]
    }
   },
   {
    "user": "my headphones got wet"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "water_damage"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "water_damage",
     "eligible": false,
     "reason": "not_covered",
     "warranty_till": "2027-09-14"
    }
   },
   {
    "agent": "Water damage is not covered. Your Rockerz 450 got wet and we checked warranty. Shall I raise a ticket?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "other",
     "summary": "Headphones got wet. Not covered.",
     "order_id": "BOAT-[hidden]"
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "BOAT-[hidden]",
     "reason": "other",
     "priority": "P2",
     "callback": "within 24 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. You will get a call within 24 hours. Thank you."
   }
  ]
 },
 {
  "name": "6 in transit, then cancelled",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Pooja Iyer",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Wave Call 2",
       "product": "smartwatch",
       "status": "in_transit",
       "warranty_till": null,
       "expected_delivery": "2026-12-26"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 1200",
       "product": "speaker",
       "status": "cancelled",
       "warranty_till": null
      }
     ]
    }
   },
   {
    "tool": "get_order_status",
    "args": {
     "order_id": "BOAT-[hidden]"
    },
    "result": {
     "status": "in_transit",
     "order_id": "BOAT-[hidden]",
     "phone": "[hidden]",
     "model": "Wave Call 2",
     "product": "smartwatch",
     "warranty_till": null,
     "expected_delivery": "2026-12-26"
    }
   },
   {
    "agent": "Your Wave Call 2 is due Saturday, 26 December."
   },
   {
    "user": "and the speaker?"
   },
   {
    "tool": "get_order_status",
    "args": {
     "order_id": "BOAT-[hidden]"
    },
    "result": {
     "status": "cancelled",
     "order_id": "BOAT-[hidden]",
     "phone": "[hidden]",
     "model": "Stone 1200",
     "product": "speaker",
     "warranty_till": null
    }
   },
   {
    "agent": "The Stone 1200 order was cancelled."
   }
  ]
 },
 {
  "name": "7 replacement already open",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Imran Shaikh",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 161",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-08-19"
      }
     ]
    }
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 409,
     "error": "REPLACEMENT_EXISTS",
     "replacement_id": "RPL-1731",
     "pickup_date": "2026-12-24",
     "slot": "morning"
    }
   },
   {
    "agent": "You already have R P L 1 7 3 1, pickup Thursday, 24 December, morning."
   }
  ]
 },
 {
  "name": "8 no pickup at pincode",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Karan Bhatia",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Rockerz 255 Pro Plus",
       "product": "neckband",
       "status": "delivered",
       "warranty_till": "2027-10-04"
      }
     ]
    }
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "bluetooth_pairing"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "bluetooth_pairing",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-10-04"
    }
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": false,
     "slots": []
    }
   },
   {
    "agent": "We cannot pick up there. Shall I raise a ticket?"
   }
  ]
 },
 {
  "name": "9 unlisted slot is never booked; API also rejects it",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "26 December morning"
   },
   {
    "agent": "26 December has only the afternoon. Does that work?"
   }
  ]
 },
 {
  "name": "10 \"let me think\" does not book",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "24 morning"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Thursday, 24 December, morning, 10 AM to 1 PM. Shall I book this replacement?"
   },
   {
    "user": "let me think"
   },
   {
    "agent": "Of course. Call us when you are ready."
   }
  ]
 },
 {
  "name": "11 handoff: damaged_on_arrival",
  "source": "Local script",
  "trace": [
   {
    "agent": "The earbuds arrived damaged. Is that right, and shall I raise a ticket?"
   },
   {
    "user": "Yes please"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "damaged_on_arrival",
     "summary": "The earbuds arrived damaged.",
     "order_id": ""
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "",
     "reason": "damaged_on_arrival",
     "priority": "P1",
     "callback": "within 4 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. A specialist will call you within 4 hours."
   },
   {
    "agent": "I'm transferring your case to a specialist because your product arrived damaged. Thank you for calling boAt."
   },
   {
    "event": "speech_complete"
   },
   {
    "event": "call_end"
   }
  ]
 },
 {
  "name": "11 handoff: wrong_item",
  "source": "Local script",
  "trace": [
   {
    "agent": "You received a speaker, not earbuds. Is that right, and shall I raise a ticket?"
   },
   {
    "user": "Yes please"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "wrong_item",
     "summary": "You received a speaker, not earbuds.",
     "order_id": ""
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "",
     "reason": "wrong_item",
     "priority": "P2",
     "callback": "within 24 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. A specialist will call you within 24 hours."
   },
   {
    "agent": "I'm transferring your case to a specialist because you received the wrong product. Thank you for calling boAt."
   },
   {
    "event": "speech_complete"
   },
   {
    "event": "call_end"
   }
  ]
 },
 {
  "name": "11 handoff: refund_request",
  "source": "Local script",
  "trace": [
   {
    "agent": "You want your money back. Is that right, and shall I raise a ticket?"
   },
   {
    "user": "Yes please"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "refund_request",
     "summary": "You want your money back.",
     "order_id": ""
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "",
     "reason": "refund_request",
     "priority": "P2",
     "callback": "within 24 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. A specialist will call you within 24 hours."
   },
   {
    "agent": "I'm transferring your case to a specialist because you asked for a refund. Thank you for calling boAt."
   },
   {
    "event": "speech_complete"
   },
   {
    "event": "call_end"
   }
  ]
 },
 {
  "name": "11 handoff: angry_customer",
  "source": "Local script",
  "trace": [
   {
    "agent": "Your problem was not fixed after two calls. Is that right, and shall I raise a ticket?"
   },
   {
    "user": "Yes please"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "angry_customer",
     "summary": "Your problem was not fixed after two calls.",
     "order_id": ""
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "",
     "reason": "angry_customer",
     "priority": "P1",
     "callback": "within 4 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. A specialist will call you within 4 hours."
   },
   {
    "agent": "I'm transferring your case to a specialist because your problem is still not resolved. Thank you for calling boAt."
   },
   {
    "event": "speech_complete"
   },
   {
    "event": "call_end"
   }
  ]
 },
 {
  "name": "11 handoff: other",
  "source": "Local script",
  "trace": [
   {
    "agent": "You want to speak to a person. Is that right, and shall I raise a ticket?"
   },
   {
    "user": "Yes please"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "other",
     "summary": "You want to speak to a person.",
     "order_id": ""
    },
    "result": {
     "status": 200,
     "created": true,
     "ticket_id": "TKT-2393",
     "phone": "[hidden]",
     "order_id": "",
     "reason": "other",
     "priority": "P2",
     "callback": "within 24 hours"
    }
   },
   {
    "agent": "Your ticket is T K T 2 3 9 3. A specialist will call you within 24 hours."
   },
   {
    "agent": "I'm transferring your case to a specialist because you asked to speak to a person. Thank you for calling boAt."
   },
   {
    "event": "speech_complete"
   },
   {
    "event": "call_end"
   }
  ]
 },
 {
  "name": "12 slow reply is called once",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Demo Test",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-30"
      }
     ],
     "latency_ms": 4500
    }
   },
   {
    "agent": "Still checking, thank you for waiting."
   },
   {
    "agent": "Thank you. Which product is it?"
   }
  ]
 },
 {
  "name": "13 server error: one retry, then offer",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 500,
     "error": "UPSTREAM_ERROR"
    }
   },
   {
    "agent": "Sorry, our system had a problem. Let me try once more."
   },
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 500,
     "error": "UPSTREAM_ERROR"
    }
   },
   {
    "agent": "It is still failing. Shall I raise a ticket?"
   }
  ]
 },
 {
  "name": "Consent pair A",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "24 morning"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Thursday, 24 December, morning, 10 AM to 1 PM. Shall I book this replacement?"
   },
   {
    "user": "Haan, book kar do"
   },
   {
    "tool": "book_replacement",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_date": "2026-12-24",
     "slot": "morning"
    },
    "result": {
     "status": 200,
     "created": true,
     "replacement_id": "RPL-6400",
     "pickup_date": "2026-12-24",
     "slot": "morning",
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_window": "10 AM to 1 PM"
    }
   },
   {
    "agent": "R P L 6 4 0 0"
   }
  ]
 },
 {
  "name": "Consent pair B",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "24 morning"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Thursday, 24 December, morning, 10 AM to 1 PM. Shall I book this replacement?"
   },
   {
    "user": "Haan, par ek minute, abhi book mat karna"
   },
   {
    "agent": "Theek hai, maine book nahi kiya."
   }
  ]
 },
 {
  "name": "Consent pair C",
  "source": "Local script",
  "trace": [
   {
    "tool": "verify_customer",
    "args": {
     "phone": "[hidden]",
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "verified": true,
     "phone": "[hidden]",
     "name": "Aditi Menon",
     "pincode": "[hidden]",
     "orders": [
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Airdopes 141",
       "product": "wireless earbuds",
       "status": "delivered",
       "warranty_till": "2027-06-09"
      },
      {
       "order_id": "BOAT-[hidden]",
       "phone": "[hidden]",
       "model": "Stone 352",
       "product": "speaker",
       "status": "delivered",
       "warranty_till": "2026-11-01"
      }
     ]
    }
   },
   {
    "agent": "Thank you, Aditi. Which product?"
   },
   {
    "user": "Airdopes, no sound"
   },
   {
    "tool": "check_warranty",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound"
    },
    "result": {
     "status": 200,
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "eligible": true,
     "reason": "in_warranty",
     "warranty_till": "2027-06-09"
    }
   },
   {
    "agent": "It is covered. Want a free replacement?"
   },
   {
    "user": "yes"
   },
   {
    "tool": "get_pickup_slots",
    "args": {
     "pincode": "[hidden]"
    },
    "result": {
     "status": 200,
     "pincode": "[hidden]",
     "serviceable": true,
     "slots": [
      {
       "date": "2026-12-24",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-24",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      },
      {
       "date": "2026-12-26",
       "slot": "afternoon",
       "window": "1 PM to 5 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "morning",
       "window": "10 AM to 1 PM"
      },
      {
       "date": "2026-12-28",
       "slot": "evening",
       "window": "5 PM to 8 PM"
      }
     ]
    }
   },
   {
    "agent": "Which slot suits you?"
   },
   {
    "user": "24 morning"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Thursday, 24 December, morning, 10 AM to 1 PM. Shall I book this replacement?"
   },
   {
    "user": "Actually 28 evening"
   },
   {
    "agent": "For your Airdopes 141, order B O A T 4 8 2 3 0 1, the issue is no sound. Pickup is Monday, 28 December, evening, 5 PM to 8 PM. Shall I book this replacement?"
   },
   {
    "user": "Yes, book it"
   },
   {
    "tool": "book_replacement",
    "args": {
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_date": "2026-12-28",
     "slot": "evening"
    },
    "result": {
     "status": 200,
     "created": true,
     "replacement_id": "RPL-6400",
     "pickup_date": "2026-12-28",
     "slot": "evening",
     "order_id": "BOAT-[hidden]",
     "issue": "no_sound",
     "pickup_window": "5 PM to 8 PM"
    }
   },
   {
    "agent": "R P L 6 4 0 0"
   }
  ]
 },
 {
  "name": "ticket failure: no ID, callback or transfer claimed",
  "source": "Local script",
  "trace": [
   {
    "agent": "You received the wrong item. Shall I raise a ticket?"
   },
   {
    "user": "Yes"
   },
   {
    "tool": "raise_ticket",
    "args": {
     "phone": "[hidden]",
     "reason": "wrong_item",
     "summary": "x"
    },
    "result": {
     "status": 500,
     "error": "UPSTREAM_ERROR"
    }
   },
   {
    "agent": "Sorry, I could not confirm the ticket."
   }
  ]
 }
];
