# GTM Server-Side Variable Template: URL PII Redaction

A Google Tag Manager server-side variable template that redacts numeric values following user-defined URL segments to protect personally identifiable information (PII).

## Features

✅ **Dynamic Keyword Configuration**: Define which URL segments should trigger redaction  
✅ **Multiple URL Sources**: Page Location, Page Referrer, or Custom URL  
✅ **Encoding Support**: Handles both encoded and decoded URLs  
✅ **Flexible**: Add/remove keywords without updating template code

## How It Works

The template scans URL paths and redacts numeric values that immediately follow specified keywords.

### Example

**Configuration**: Keywords = `customers`, `account-details`

| Input URL                             | Output URL                                             |
| ------------------------------------- | ------------------------------------------------------ |
| `/customers/123`                      | `/customers/[*redacted*]`                              |
| `/account-details/2563`               | `/account-details/[*redacted*]`                        |
| `/customers/123/account-details/2563` | `/customers/[*redacted*]/account-details/[*redacted*]` |
| `/some/123`                           | `/some/123` _(unchanged - no keyword match)_           |
| `/some-random-page`                   | `/some-random-page` _(unchanged)_                      |

## Usage

### 1. Create Variable

1. Go to **Variables** → **User-Defined Variables**
2. Click **New**
3. Select your "URL PII Redaction" template

### 2. Configure

**URL Source**: Choose one of:

- **Page Location** - Uses `page_location` from event data
- **Page Referrer** - Uses `page_referrer` from event data
- **Custom** - Enter a custom URL or variable

**Redaction Rules**: Add URL segments to redact

- Click **Add Segment**
- Enter segment name (e.g., `customers`, `account-details`, `user-id`)
- Add as many segments as needed

### 3. Use Variable

Reference this variable in your tags, triggers, or other variables to get the redacted URL.

## Configuration Examples

**Segments to add:**

- `customers`
- `orders`
- `invoices`
- `account-details`

**Result:**

- `/customers/12345/orders/67890` → `/customers/[*redacted*]/orders/[*redacted*]`

## Technical Details

### Supported Patterns

✅ Redacts numeric segments following defined keywords  
✅ Preserves query parameters and hash fragments  
✅ Handles URL-encoded input  
✅ Case-sensitive keyword matching

### What Gets Redacted

Only path segments that:

1. Contain **only digits** (0-9)
2. Immediately **follow** a configured keyword

### What Doesn't Get Redacted

- Non-numeric segments
- Numbers in query parameters
- Numbers in hash fragments
- Numbers not following a keyword
