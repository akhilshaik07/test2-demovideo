
import { AppConfig } from "../../types";

export const appConfig: any = {
  "app": {
    "id": "tpl-crm",
    "name": "CRM Dashboard",
    "version": "1.0.0",
    "description": ""
  },
  "pages": [
    {
      "id": "v1",
      "slug": "v1",
      "name": "Contacts",
      "title": "Contacts",
      "type": "table",
      "entity": "contacts",
      "actions": [
        {
          "label": "Add Contact",
          "type": "create"
        },
        {
          "label": "Import CSV",
          "type": "import_csv"
        }
      ],
      "layout": {
        "showSearch": true,
        "pageSize": 20
      }
    },
    {
      "id": "v2",
      "slug": "v2",
      "name": "Add Contact",
      "title": "Add Contact",
      "type": "form",
      "entity": "contacts"
    },
    {
      "id": "v3",
      "slug": "v3",
      "name": "Deals Pipeline",
      "title": "Deals Pipeline",
      "type": "table",
      "entity": "deals",
      "actions": [
        {
          "label": "Add Deal",
          "type": "create"
        }
      ]
    },
    {
      "id": "v5",
      "slug": "v5",
      "name": "Add Deal",
      "title": "Add Deal",
      "type": "form",
      "entity": "deals"
    },
    {
      "id": "v4",
      "slug": "v4",
      "name": "Sign In",
      "title": "Sign In",
      "type": "auth"
    }
  ],
  "entities": [
    {
      "name": "contacts",
      "label": "Contacts",
      "timestamps": true,
      "fields": [
        {
          "name": "full_name",
          "label": "Full Name",
          "type": "text",
          "required": true,
          "options": [],
          "unique": false,
          "hidden": false
        },
        {
          "name": "email",
          "label": "Email",
          "type": "email",
          "required": true,
          "options": [],
          "unique": true,
          "hidden": false
        },
        {
          "name": "phone",
          "label": "Phone",
          "type": "text",
          "required": false,
          "options": [],
          "unique": false,
          "hidden": false
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "required": false,
          "options": [
            "lead",
            "prospect",
            "customer",
            "churned"
          ],
          "unique": false,
          "hidden": false
        },
        {
          "name": "company",
          "label": "Company",
          "type": "text",
          "required": false,
          "options": [],
          "unique": false,
          "hidden": false
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea",
          "required": false,
          "options": [],
          "unique": false,
          "hidden": false
        }
      ]
    },
    {
      "name": "deals",
      "label": "Deals",
      "timestamps": true,
      "fields": [
        {
          "name": "title",
          "label": "Title",
          "type": "text",
          "required": true,
          "options": [],
          "unique": false,
          "hidden": false
        },
        {
          "name": "value",
          "label": "Value",
          "type": "number",
          "required": false,
          "options": [],
          "unique": false,
          "hidden": false
        },
        {
          "name": "stage",
          "label": "Stage",
          "type": "select",
          "required": false,
          "options": [
            "discovery",
            "proposal",
            "negotiation",
            "closed_won",
            "closed_lost"
          ],
          "unique": false,
          "hidden": false
        },
        {
          "name": "close_date",
          "label": "Date",
          "type": "date",
          "required": false,
          "options": [],
          "unique": false,
          "hidden": false
        }
      ]
    }
  ],
  "views": [
    {
      "id": "v1",
      "title": "Contacts",
      "type": "table",
      "entity": "contacts",
      "actions": [
        {
          "label": "Add Contact",
          "type": "create"
        },
        {
          "label": "Import CSV",
          "type": "import_csv"
        }
      ],
      "layout": {
        "showSearch": true,
        "pageSize": 20
      }
    },
    {
      "id": "v2",
      "title": "Add Contact",
      "type": "form",
      "entity": "contacts"
    },
    {
      "id": "v3",
      "title": "Deals Pipeline",
      "type": "table",
      "entity": "deals",
      "actions": [
        {
          "label": "Add Deal",
          "type": "create"
        }
      ]
    },
    {
      "id": "v5",
      "title": "Add Deal",
      "type": "form",
      "entity": "deals"
    },
    {
      "id": "v4",
      "title": "Sign In",
      "type": "auth"
    }
  ],
  "name": "CRM Dashboard",
  "auth": {
    "enabled": true,
    "provider": "email",
    "protect": [
      "v1",
      "v3"
    ]
  },
  "i18n": {
    "defaultLocale": "en",
    "supportedLocales": [
      "en",
      "hi"
    ],
    "translations": {
      "en": {
        "submit": "Submit",
        "Add Contact": "Add Contact",
        "Add Deal": "Add Deal",
        "sign_in": "Sign In"
      },
      "hi": {
        "submit": "जमा करें",
        "Add Contact": "संपर्क जोड़ें",
        "Add Deal": "डील जोड़ें",
        "sign_in": "साइन इन करें"
      }
    }
  }
};
