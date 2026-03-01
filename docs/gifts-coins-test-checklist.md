# Gifts & Coins Test Checklist

## 1) Atomic Transfer
- Send one gift from user A to user B.
- Verify A balance decreases exactly by gift price.
- Verify B balance increases exactly by same amount.
- Verify two ledger rows exist with same `txid` (`gift_send`, `gift_receive`).

## 2) Secret Coins Add
- Open secret panel and add `N` coins to a member.
- Verify member DB balance becomes `before + N`.
- Verify one ledger row with `event_type=secret_admin_add`.

## 3) Validation
- Try sending gift with tampered client `coin` value.
- Expected: server uses DB gift price only.
- Try invalid gift file.
- Expected: rejected with `الهدية غير صالحة`.

## 4) Rate Limit
- Send gifts quickly more than limit in short window.
- Expected: request rejected with rate-limit message.

## 5) Idempotency
- Re-send same `request_id` (or duplicate quick submit).
- Expected: duplicate request does not apply transfer twice.

## 6) Guest Blocking
- Attempt sending gift to visitor.
- Expected: rejected with visitor message.

## 7) Persistent Notification
- Send gift to offline member.
- Member logs in.
- Expected: receives pending gift notification from DB.

## 8) Audit
- From secret panel, run `سجل الكوينز`.
- Expected: get rows with actor/amount/before/after/time.

